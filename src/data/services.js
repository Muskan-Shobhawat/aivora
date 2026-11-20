import { img } from '@/config/site';

/**
 * Single source of truth for every service page.
 * `icon` is a key resolved in src/components/ServiceIcon.js (keeps this file server-safe).
 */
export const services = [
  {
    slug: 'web-development',
    icon: 'web',
    title: 'Web Development',
    short: 'Fast, secure and SEO-ready websites & web apps built on modern stacks.',
    tagline: 'Websites that load fast, rank well and convert visitors into customers.',
    image: img('photo-1498050108023-c5249f4df085'),
    gallery: img('photo-1461749280684-dccba630e2f6', 900),
    overview:
      'From high-converting landing pages to complex web applications, we engineer websites that are blazing fast, accessible and built to scale. Every build is responsive, search-engine friendly and designed around your business goals — not templates.',
    features: [
      { title: 'Custom Websites', text: 'Pixel-perfect, brand-aligned sites built from scratch with Next.js and React.' },
      { title: 'E-commerce Stores', text: 'Shopify, WooCommerce and headless commerce with smooth checkout flows.' },
      { title: 'Web Applications', text: 'Dashboards, portals and SaaS products with secure auth and real-time data.' },
      { title: 'CMS Integration', text: 'Edit your content easily with WordPress, Sanity, Strapi or Contentful.' },
      { title: 'Performance & SEO', text: 'Core Web Vitals tuning, semantic markup and technical SEO baked in.' },
      { title: 'Maintenance & Support', text: 'Hosting, updates, backups and security monitoring after launch.' },
    ],
    deliverables: ['Responsive UI for mobile, tablet & desktop', 'Speed-optimised build (90+ Lighthouse target)', 'On-page SEO & analytics setup', 'Secure hosting & SSL configuration', 'Training & handover documentation'],
    tools: ['Next.js', 'React', 'Node.js', 'WordPress', 'Shopify', 'Tailwind', 'MUI', 'Vercel', 'AWS'],
    faqs: [
      { q: 'How long does a website take?', a: 'A typical business website takes 2–4 weeks. Larger web applications are planned in milestones, usually 6–12 weeks.' },
      { q: 'Will my website be mobile friendly?', a: 'Always. Every site we build is designed mobile-first and tested across devices and browsers.' },
      { q: 'Can I update the content myself?', a: 'Yes — we can integrate a CMS so your team can edit pages, blogs and products without touching code.' },
    ],
  },
  {
    slug: 'app-development',
    icon: 'app',
    title: 'App Development',
    short: 'Native & cross-platform mobile apps for iOS and Android that users love.',
    tagline: 'Beautiful, high-performance mobile apps from idea to App Store.',
    image: img('photo-1551650975-87deedd944c3'),
    gallery: img('photo-1512941937669-90a1b58e7e9c', 900),
    overview:
      'We design and build mobile apps that feel effortless to use. Whether you need a cross-platform MVP to validate an idea or a feature-rich native app, our team covers UX, development, backend, testing and store launch.',
    features: [
      { title: 'iOS & Android Apps', text: 'Cross-platform apps with Flutter and React Native — one codebase, two stores.' },
      { title: 'UI/UX for Mobile', text: 'Intuitive flows, micro-interactions and accessible design systems.' },
      { title: 'Backend & APIs', text: 'Scalable APIs, push notifications, payments and real-time sync.' },
      { title: 'MVP Development', text: 'Launch quickly, validate with real users and iterate with confidence.' },
      { title: 'App Store Launch', text: 'Store listings, compliance reviews and release management handled.' },
      { title: 'Ongoing Updates', text: 'OS compatibility, crash monitoring and new feature roll-outs.' },
    ],
    deliverables: ['Clickable prototype before development', 'iOS & Android builds from one codebase', 'Admin panel for content & users', 'Analytics & crash reporting', 'Play Store & App Store submission'],
    tools: ['Flutter', 'React Native', 'Swift', 'Kotlin', 'Firebase', 'Supabase', 'Node.js', 'Figma'],
    faqs: [
      { q: 'Native or cross-platform — which should I choose?', a: 'For most products cross-platform (Flutter / React Native) gives near-native performance at lower cost. We recommend native when you need deep device integrations.' },
      { q: 'Do you publish the app to the stores?', a: 'Yes. We handle developer accounts guidance, store listings, review compliance and the release itself.' },
      { q: 'Can you work on my existing app?', a: 'Absolutely. We start with a code audit, then fix, optimise or extend your current app.' },
    ],
  },
  {
    slug: 'ai-integrations',
    icon: 'ai',
    title: 'AI Integrations',
    short: 'Chatbots, automation and custom AI features that make your business smarter.',
    tagline: 'Put AI to work — automate tasks, delight customers and unlock insights.',
    image: img('photo-1677442136019-21780ecad995'),
    gallery: img('photo-1620712943543-bcc4688e7485', 900),
    overview:
      'We help businesses move from AI curiosity to real results. Our team integrates large language models, computer vision and automation into your products and workflows — securely, responsibly and with measurable ROI.',
    features: [
      { title: 'AI Chatbots & Assistants', text: '24/7 support and sales assistants trained on your own documents and data.' },
      { title: 'Workflow Automation', text: 'Automate repetitive tasks across email, CRM, sheets and internal tools.' },
      { title: 'Custom LLM Features', text: 'Summaries, smart search, content generation and copilots inside your app.' },
      { title: 'Document Intelligence', text: 'Extract, classify and process data from PDFs, invoices and forms.' },
      { title: 'Recommendation Engines', text: 'Personalised products, content and offers powered by your data.' },
      { title: 'AI Strategy & Consulting', text: 'Identify high-impact use cases and roll them out safely.' },
    ],
    deliverables: ['AI opportunity audit for your business', 'Secure integration with your data sources', 'Custom-trained assistant or automation', 'Usage, cost and quality dashboards', 'Team training & guidelines'],
    tools: ['OpenAI', 'Claude', 'Gemini', 'LangChain', 'Python', 'Vector DBs', 'n8n', 'Zapier', 'Hugging Face'],
    faqs: [
      { q: 'Is my business data safe?', a: 'Yes. We use enterprise-grade APIs, keep data in your control and follow privacy best practices for every integration.' },
      { q: 'Do I need a big budget to start with AI?', a: 'No. Many of our clients start with a focused pilot — like a support chatbot — and scale once it proves its value.' },
      { q: 'Can AI work with my existing software?', a: 'In most cases, yes. We connect AI to CRMs, help desks, websites, spreadsheets and custom systems via APIs.' },
    ],
  },
  {
    slug: 'graphic-designing',
    icon: 'design',
    title: 'Graphic Designing',
    short: 'Logos, brand identities and visuals that make your brand unforgettable.',
    tagline: 'Design that speaks for your brand before you say a word.',
    image: img('photo-1626785774573-4b799315345d'),
    gallery: img('photo-1561070791-2526d30994b5', 900),
    overview:
      'Great design builds trust instantly. We craft cohesive brand identities and marketing creatives that look stunning across every touchpoint — from your logo and website to social posts, packaging and print.',
    features: [
      { title: 'Logo & Brand Identity', text: 'Memorable logos, colour palettes, typography and brand guidelines.' },
      { title: 'Social Media Creatives', text: 'Scroll-stopping posts, carousels, stories and ad creatives.' },
      { title: 'UI/UX Design', text: 'Wireframes, prototypes and design systems for web and mobile.' },
      { title: 'Print & Packaging', text: 'Brochures, business cards, flyers, banners and product packaging.' },
      { title: 'Presentations', text: 'Pitch decks and corporate presentations that persuade.' },
      { title: 'Illustrations & Icons', text: 'Custom illustrations and icon sets unique to your brand.' },
    ],
    deliverables: ['Multiple initial concepts', 'Unlimited-feel revision rounds within scope', 'Source files (AI, PSD, Figma)', 'Brand guideline document', 'Print-ready & web-ready exports'],
    tools: ['Figma', 'Illustrator', 'Photoshop', 'InDesign', 'Canva', 'After Effects', 'Midjourney'],
    faqs: [
      { q: 'How many logo concepts will I get?', a: 'Our branding packages typically include 3 distinct concepts, refined through revision rounds until you love it.' },
      { q: 'Do I get the source files?', a: 'Yes — you receive full ownership and all editable source files on project completion.' },
      { q: 'Can you design ongoing monthly creatives?', a: 'Yes, we offer monthly design retainers for social media, ads and marketing collateral.' },
    ],
  },
  {
    slug: 'video-editing',
    icon: 'video',
    title: 'Video Editing',
    short: 'Reels, ads, YouTube and corporate videos edited to captivate and convert.',
    tagline: 'Stories that stop the scroll and keep viewers watching.',
    image: img('photo-1574717024653-61fd2cf4d44d'),
    gallery: img('photo-1535378917042-10a22c95931a', 900),
    overview:
      'Video is the most engaging format online. Our editors turn raw footage into polished, platform-ready content with motion graphics, colour grading, sound design and captions that keep audiences hooked.',
    features: [
      { title: 'Reels & Shorts', text: 'Fast-paced vertical edits optimised for Instagram, TikTok and YouTube Shorts.' },
      { title: 'YouTube Videos', text: 'Long-form editing with B-roll, retention cuts, thumbnails and chapters.' },
      { title: 'Ad Creatives', text: 'Performance-driven video ads built for Meta, Google and YouTube.' },
      { title: 'Motion Graphics', text: 'Animated titles, logo reveals, explainers and kinetic typography.' },
      { title: 'Corporate Videos', text: 'Brand films, testimonials, product demos and event highlights.' },
      { title: 'Colour & Sound', text: 'Professional colour grading, audio cleanup, music and SFX.' },
    ],
    deliverables: ['Platform-specific aspect ratios', 'Burned-in or SRT captions', 'Licensed music & sound effects', 'Custom thumbnails', 'Fast turnaround with revisions'],
    tools: ['Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Final Cut Pro', 'CapCut', 'Audition'],
    faqs: [
      { q: 'What is your typical turnaround time?', a: 'Short-form reels are usually delivered in 24–48 hours; longer videos in 3–5 working days depending on complexity.' },
      { q: 'How do I send my raw footage?', a: 'Share via Google Drive, Dropbox or WeTransfer — we will set up a shared folder for your project.' },
      { q: 'Do you offer monthly video packages?', a: 'Yes, our monthly packages are ideal for creators and brands posting content consistently.' },
    ],
  },
  {
    slug: 'social-media-management',
    icon: 'social',
    title: 'Social Media Management',
    short: 'Strategy, content and community management that grows engaged audiences.',
    tagline: 'Consistent, on-brand social presence that builds a real community.',
    image: img('photo-1611162617474-5b21e879e113'),
    gallery: img('photo-1563986768609-322da13575f3', 900),
    overview:
      'We manage your social channels end-to-end — strategy, content calendars, design, copywriting, publishing, engagement and reporting — so you can focus on running your business while your brand grows online.',
    features: [
      { title: 'Content Strategy', text: 'Audience research, content pillars and a clear monthly calendar.' },
      { title: 'Content Creation', text: 'Posts, carousels, reels and stories designed and written for your brand.' },
      { title: 'Publishing & Scheduling', text: 'Consistent posting at the best times on every platform.' },
      { title: 'Community Management', text: 'Timely replies to comments and DMs that build loyalty.' },
      { title: 'Influencer Collaborations', text: 'Find and manage creators who fit your brand and audience.' },
      { title: 'Monthly Reports', text: 'Clear analytics on reach, engagement, followers and leads.' },
    ],
    deliverables: ['Monthly content calendar', 'Designed posts, reels & stories', 'Captions with hashtag research', 'Profile optimisation', 'Monthly performance report'],
    tools: ['Instagram', 'Facebook', 'LinkedIn', 'X', 'YouTube', 'Meta Business Suite', 'Buffer', 'Canva'],
    faqs: [
      { q: 'Which platforms do you manage?', a: 'Instagram, Facebook, LinkedIn, X, YouTube and Pinterest — we recommend the right mix for your audience.' },
      { q: 'How many posts per month?', a: 'Packages typically range from 12 to 30 posts per month, plus stories and reels depending on your plan.' },
      { q: 'Do I get to approve content?', a: 'Yes. You review and approve the content calendar before anything is published.' },
    ],
  },
  {
    slug: 'digital-marketing',
    icon: 'marketing',
    title: 'Digital Marketing',
    short: 'SEO, Google & Meta Ads, email and performance marketing that drives ROI.',
    tagline: 'Data-driven campaigns that bring traffic, leads and revenue.',
    image: img('photo-1460925895917-afdab827c52f'),
    gallery: img('photo-1432888498266-38ffec3eaf0a', 900),
    overview:
      'Our growth team combines SEO, paid advertising, content and conversion optimisation into one strategy focused on what matters — measurable business results. Every rupee and dollar is tracked, tested and optimised.',
    features: [
      { title: 'Search Engine Optimisation', text: 'Technical, on-page and off-page SEO plus local SEO to rank higher on Google.' },
      { title: 'Google Ads (PPC)', text: 'Search, Display, Shopping and YouTube campaigns with tight cost control.' },
      { title: 'Meta & Social Ads', text: 'Targeted Facebook, Instagram and LinkedIn ads that generate leads and sales.' },
      { title: 'Email & WhatsApp Marketing', text: 'Automated flows, newsletters and broadcasts that nurture customers.' },
      { title: 'Content Marketing', text: 'Blogs, landing pages and lead magnets that attract and convert.' },
      { title: 'Analytics & CRO', text: 'GA4, tag management, funnels and A/B tests to boost conversion rates.' },
    ],
    deliverables: ['Full marketing & SEO audit', 'Keyword and competitor research', 'Campaign setup with conversion tracking', 'Weekly optimisation & A/B testing', 'Transparent monthly ROI reports'],
    tools: ['Google Ads', 'Meta Ads', 'GA4', 'Search Console', 'SEMrush', 'Ahrefs', 'Mailchimp', 'HubSpot', 'Tag Manager'],
    faqs: [
      { q: 'How long does SEO take to show results?', a: 'SEO is a long-term investment — most sites see meaningful movement in 3–6 months, with compounding growth after.' },
      { q: 'What ad budget do I need?', a: 'We work with budgets of all sizes and recommend a starting spend based on your goals, industry and competition.' },
      { q: 'Will I be able to see results?', a: 'Yes. You get clear monthly reports and access to dashboards showing traffic, leads, cost per lead and ROI.' },
    ],
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);
