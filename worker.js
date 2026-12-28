const TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
const MAX_BODY_BYTES = 12_000;
const MAX_TURNSTILE_TOKEN_LENGTH = 2048;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const jsonResponse = (status, body) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' },
  });

const singleLine = (value) => value.replace(/[\r\n]+/g, ' ').trim();
const isString = (value) => typeof value === 'string';

const rateLimitBuckets = new Map();

function isAutomationRequest(request, payload) {
  const userAgent = (request.headers.get('User-Agent') || '').toLowerCase();
  const automationUserAgents = /playwright|puppeteer|selenium|webdriver|headlesschrome|phantomjs|crawler|spider|bot/i;
  const automation = payload?.automation;
  return automationUserAgents.test(userAgent) || automation?.webdriver === true || automation?.headless === true;
}

function checkRateLimit(request) {
  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const now = Date.now();
  let bucket = rateLimitBuckets.get(ip);
  if (!bucket || now - bucket.startedAt >= RATE_LIMIT_WINDOW_MS) {
    bucket = { startedAt: now, count: 0 };
  }
  bucket.count += 1;
  rateLimitBuckets.set(ip, bucket);

  if (rateLimitBuckets.size > 5000) {
    for (const [key, value] of rateLimitBuckets) {
      if (now - value.startedAt >= RATE_LIMIT_WINDOW_MS) rateLimitBuckets.delete(key);
    }
  }

  if (bucket.count > RATE_LIMIT_MAX_REQUESTS) {
    const retryAfter = Math.max(1, Math.ceil((RATE_LIMIT_WINDOW_MS - (now - bucket.startedAt)) / 1000));
    return { allowed: false, retryAfter };
  }
  return { allowed: true, retryAfter: 0 };
}

function sanitizeEnquiry(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) return null;

  const name = isString(payload.name) ? singleLine(payload.name) : '';
  const email = isString(payload.email) ? singleLine(payload.email).toLowerCase() : '';
  const company = isString(payload.company) ? singleLine(payload.company) : '';
  const projectDetails = isString(payload.projectDetails) ? payload.projectDetails.trim() : '';
  const phone = isString(payload.phone) ? singleLine(payload.phone) : '';
  const projectType = isString(payload.projectType) ? singleLine(payload.projectType) : '';
  const budget = isString(payload.budget) ? singleLine(payload.budget) : '';
  const timeline = isString(payload.timeline) ? singleLine(payload.timeline) : '';

  if (
    !name || name.length > 100 ||
    !email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    company.length > 150 ||
    !projectDetails || projectDetails.length > 2000 ||
    phone.length > 40 || projectType.length > 100 || budget.length > 100 || timeline.length > 100
  ) return null;

  return { name, email, company, projectDetails, phone, projectType, budget, timeline };
}

async function verifyTurnstile(token, request, secret) {
  const formData = new URLSearchParams({ secret, response: token });
  const clientIp = request.headers.get('CF-Connecting-IP');
  if (clientIp) formData.set('remoteip', clientIp);

  const response = await fetch(TURNSTILE_VERIFY_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: formData,
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) return false;

  const result = await response.json();
  return result.success === true;
}

async function handleEnquiry(request, env) {
  if (request.method !== 'POST') {
    return jsonResponse(405, { ok: false, error: 'Method not allowed.' });
  }

  const contentLength = Number(request.headers.get('Content-Length') || 0);
  if (contentLength > MAX_BODY_BYTES) return jsonResponse(400, { ok: false, error: 'Invalid input.' });

  let payload;
  try {
    const rawBody = await request.text();
    if (new TextEncoder().encode(rawBody).byteLength > MAX_BODY_BYTES) {
      return jsonResponse(400, { ok: false, error: 'Invalid input.' });
    }
    payload = JSON.parse(rawBody);
  } catch {
    return jsonResponse(400, { ok: false, error: 'Invalid input.' });
  }

  // Silently accept automated honeypot submissions without forwarding them.
  if (isString(payload?.website) && payload.website.trim()) {
    return jsonResponse(200, { ok: true, message: 'Enquiry received.' });
  }

  if (isAutomationRequest(request, payload)) {
    return jsonResponse(403, { ok: false, error: 'Bot verification failed.' });
  }

  const rateLimit = checkRateLimit(request);
  if (!rateLimit.allowed) {
    return new Response(JSON.stringify({ ok: false, error: 'Too many requests.' }), {
      status: 429,
      headers: {
        'Content-Type': 'application/json; charset=utf-8',
        'Cache-Control': 'no-store',
        'Retry-After': String(rateLimit.retryAfter),
      },
    });
  }

  const token = payload?.turnstileToken;
  if (!isString(token) || !token.trim() || token.length > MAX_TURNSTILE_TOKEN_LENGTH) {
    return jsonResponse(403, { ok: false, error: 'Bot verification failed.' });
  }

  const enquiry = sanitizeEnquiry(payload);
  if (!enquiry) return jsonResponse(400, { ok: false, error: 'Invalid input.' });

  if (!env.TURNSTILE_SECRET || !env.SHARED_SECRET || !env.APPS_SCRIPT_URL) {
    return jsonResponse(502, { ok: false, error: 'Upstream service unavailable.' });
  }

  let appsScriptUrl;
  try {
    appsScriptUrl = new URL(env.APPS_SCRIPT_URL);
    if (
      appsScriptUrl.protocol !== 'https:' ||
      appsScriptUrl.hostname !== 'script.google.com' ||
      !/^\/macros\/s\/[^/]+\/exec\/?$/.test(appsScriptUrl.pathname)
    ) return jsonResponse(502, { ok: false, error: 'Upstream service unavailable.' });
  } catch {
    return jsonResponse(502, { ok: false, error: 'Upstream service unavailable.' });
  }

  try {
    if (!(await verifyTurnstile(token, request, env.TURNSTILE_SECRET))) {
      return jsonResponse(403, { ok: false, error: 'Bot verification failed.' });
    }
  } catch {
    return jsonResponse(403, { ok: false, error: 'Bot verification failed.' });
  }

  const { allowed, retryAfter } = checkRateLimit(request);
  if (!allowed) {
    return jsonResponse(429, { ok: false, error: 'Too many requests. Please try again later.', retryAfter });
  }

  try {
    const upstream = await fetch(appsScriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ ...enquiry, secret: env.SHARED_SECRET }),
      redirect: 'follow',
      signal: AbortSignal.timeout(15_000),
    });

    if (!upstream.ok) return jsonResponse(502, { ok: false, error: 'Upstream service unavailable.' });

    const responseText = await upstream.text();
    console.log('APPS_SCRIPT_RESPONSE', JSON.stringify({ status: upstream.status, contentType: upstream.headers.get('content-type'), bodyShape: responseText.slice(0, 500) }));
    let result = null;
    try {
      result = JSON.parse(responseText);
    } catch {
      result = null;
    }

    if (!result || (result.status !== 'success' && result.ok !== true)) {
      return jsonResponse(502, { ok: false, error: 'Upstream service unavailable.' });
    }
  } catch {
    return jsonResponse(502, { ok: false, error: 'Upstream service unavailable.' });
  }

  return jsonResponse(200, { ok: true, message: 'Enquiry received.' });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/enquiry') return handleEnquiry(request, env);
    return env.ASSETS.fetch(request);
  },
};