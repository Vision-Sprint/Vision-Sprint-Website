import fs from 'node:fs'
import {getCliClient} from 'sanity/cli'

const client = getCliClient({apiVersion: '2025-01-01'})

async function uploadImage(filePath, filename, alt, contentType) {
  const asset = await client.assets.upload('image', fs.createReadStream(filePath), {filename, contentType})
  return {_type: 'image', asset: {_type: 'reference', _ref: asset._id}, alt}
}

const authorImage = await uploadImage(
  '/home/thokozani/Documents/Work/Teekay_Website/public/profile-pictures/Thokozani-headshot.webp',
  'Thokozani-headshot.webp',
  'Thokozani Tshabalala',
  'image/webp',
)

const author = await client.createOrReplace({
  _id: 'author-thokozani-tshabalala',
  _type: 'author',
  name: 'Thokozani Tshabalala',
  slug: {_type: 'slug', current: 'thokozani-tshabalala'},
  role: 'Founder & Digital Product Consultant',
  bio: 'Thokozani Tshabalala helps businesses build high-performance websites, lead systems, and digital products.',
  image: authorImage,
  socialUrl: 'https://www.visionsprint.co.za',
})

const category = await client.createOrReplace({
  _id: 'category-digital-growth',
  _type: 'category',
  title: 'Digital Growth',
  slug: {_type: 'slug', current: 'digital-growth'},
  description: 'Web strategy, lead generation, SEO, and digital operations for growing businesses.',
})

const coverImage = await uploadImage(
  '/home/thokozani/Documents/Vision Sprint The Organisation/Vision-Sprint-Website/public/blog-page/blog-01/CATERING-SERVICE-BLOG-POST-and-INFORMATIC-AD.png',
  'CATERING-SERVICE-BLOG-POST-and-INFORMATIC-AD.png',
  'Catering business lead generation and digital strategy',
  'image/png'
)

let blockIndex = 0
const block = (text, style = 'normal', marks = []) => ({
  _key: `block-${++blockIndex}`,
  _type: 'block',
  style,
  markDefs: [],
  children: [{_key: `span-${blockIndex}`, _type: 'span', text, marks}],
})

const intro = block('Catering businesses in Johannesburg rarely lose contracts because their food tastes bad—they lose them before a prospective client ever gets to a tasting. When an office manager in Sandton, a wedding planner in Midrand, or an event coordinator in Rosebank needs a caterer, they judge reliability by speed, digital professionalism, and friction-free communication.')
const breakdown = block('The core breakdown happens across five major areas—comparing where most Joburg caterers leak leads against what the top operators do differently.')

const body = [
  intro,
  breakdown,
  block('1. The “Speed-to-Quote” Leak (Slow, Manual Proposals)', 'h2'),
  block('What most Joburg caterers do wrong', 'h3'),
  block('When a corporate PA or bride submits an inquiry, it sits in an unmonitored info@ inbox or gets lost in a personal WhatsApp thread. By the time a manual Word document or PDF quote arrives 48–72 hours later, the client has already booked someone else.'),
  block('What top competitors do', 'h3'),
  block('They treat speed as a sales weapon. Leading caterers use automated inquiry forms that instantly capture guest count, dietary needs (Halaal, Kosher, vegan), venue, and budget, firing off an immediate acknowledgment and delivering a branded, itemized proposal within a few hours.'),

  block('2. Invisible Local Search & Outdated Websites', 'h2'),
  block('What most Joburg caterers do wrong', 'h3'),
  block('Many rely almost entirely on word-of-mouth or an Instagram page with no pricing guide, broken links, or blurry phone photos. Worse, their websites are slow on mobile, lack SSL certificates, or fail to rank for high-intent local searches like “corporate catering Sandton”, “Halaal event catering Johannesburg”, or “wedding catering Bryanston”.'),
  block('What top competitors do', 'h3'),
  block('They treat their website as a 24/7 digital showroom and lead-generation engine. They maintain dedicated landing pages for specific niches (corporate lunches, weddings, private platters), keep their Google Business Profiles updated with fresh event photos and 5-star reviews, and make mobile browsing effortless.'),

  block('3. Generic Menus vs. “Frictionless” Packaging', 'h2'),
  block('What most Joburg caterers do wrong', 'h3'),
  block('Sending a 12-page raw ingredient list and forcing a busy client to build a menu from scratch. High cognitive load kills conversions—especially for corporate clients who just need a per-head price that includes crockery, staffing, and delivery.'),
  block('What top competitors do', 'h3'),
  block('They sell curated, tiered packages (e.g., Executive Boardroom Drop-Off, Gala Plated Experience) with transparent starting-from pricing, clear dietary tags, and add-on options. They remove guesswork so a client can get internal budget approval in ten minutes.'),

  block('4. Competing on Price Instead of Trust & Presentation', 'h2'),
  block('What most Joburg caterers do wrong', 'h3'),
  block('Trying to win tenders by undercutting competitors. Cutting margins leads to understaffing, forgotten equipment, or unlabelled buffet dishes—resulting in one-off gigs that never turn into repeat corporate retainers.'),
  block('What top competitors do', 'h3'),
  block('They sell peace of mind. Their digital presence showcases crisp uniforms, styled buffet setups, food safety compliance, and video testimonials from recognizable Joburg brands. Corporate clients gladly pay 20% more to know the caterer will not embarrass them in front of executives.'),

  block('5. Zero Post-Event Follow-Up (Leaving Repeat Revenue on the Table)', 'h2'),
  block('What most Joburg caterers do wrong', 'h3'),
  block('Once the invoice is paid and the chafing dishes are packed, communication stops completely. They treat every event as a one-night transaction rather than the start of an annual corporate account.'),
  block('What top competitors do', 'h3'),
  block('They run simple automated follow-ups—asking for a Google review 48 hours after the event, and checking in ahead of peak calendar moments (year-end functions, Women’s Day, Heritage Day, Q4 board meetings) so they are top-of-mind before the client even starts searching again.'),

  block('Suggested Blog Angles for Your Agency', 'h2'),
  block('Since your goal is to attract Joburg catering owners as clients for web development, SEO, and marketing, frame the post around their revenue rather than technical jargon.'),
  block('The “Ghost Lead” angle', 'h3'),
  block('Why Johannesburg Catering Companies Lose 60% of Their Corporate Inquiries Before Sending a Quote. Focus on slow response times, broken contact forms, and mobile UX, positioning your web and CRM systems as the fix.'),
]

await client.createOrReplace({
  _id: 'blog-post-why-catering-companies-lose-corporate-inquiries',
  _type: 'blogPost',
  title: 'Why Johannesburg Catering Companies Lose Corporate Inquiries Before Sending a Quote',
  slug: {_type: 'slug', current: 'why-johannesburg-catering-companies-lose-corporate-inquiries'},
  excerpt: 'Joburg caterers often lose contracts before the tasting stage. See the five biggest digital and sales leaks—and what high-performing competitors do differently.',
  coverImage,
  body,
  author: {_type: 'reference', _ref: author._id},
  categories: [{_type: 'reference', _ref: category._id, _key: 'digital-growth'}],
  tags: ['catering', 'Johannesburg', 'lead generation', 'web strategy', 'CRM', 'SEO'],
  publishedAt: new Date().toISOString(),
  seoTitle: 'Why Joburg Caterers Lose Corporate Inquiries',
  seoDescription: 'Discover five reasons Johannesburg catering companies lose corporate inquiries—and how faster quotes, local SEO, better packaging, trust, and follow-up can win repeat revenue.',
})

console.log('Published sample blog post and attached author/cover images.')
