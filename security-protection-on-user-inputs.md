# Security Protection on User Inputs

## Contact Us Forms

The public project enquiry form uses multiple layers of protection:

- Server-side Cloudflare Turnstile verification before the enquiry is forwarded.
- Honeypot validation to silently reject obvious automated submissions.
- Browser payload validation and strict length, required-field, and email-format checks.
- User-Agent and browser automation detection for Playwright, Puppeteer, Selenium, WebDriver, headless browsers, crawlers, spiders, and bots.
- A Worker-level per-IP rate limit of five requests per minute.
- A constant-time shared-secret check in Apps Script before reading or recording enquiries.

Note: automation checks can be bypassed by bots spoofing headers and browser values, while Turnstile remains the primary server-side bot protection.
