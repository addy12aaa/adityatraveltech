export interface DiaryMoment {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  date: string;
  image: string;
  caption: string;
  camera?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Websites & Landing Pages' | 'Marketing & Ads' | 'Creative & Design' | 'CRM & Tools';
  badge: string;
  summary: string;
  description: string;
  challenge: string;
  solution: string;
  impact: string[];
  deliverables: string[];
  techStack: string[];
  image: string;
  liveUrl?: string;
  year: string;
  client: string;
  featured?: boolean;
}

export interface JourneyStory {
  id: string;
  title: string;
  location: string;
  date: string;
  readTime: string;
  tag: string;
  image: string;
  excerpt: string;
  paragraphs: string[];
  highlights: string[];
}

export interface ServiceItem {
  number: string;
  category: string;
  title: string;
  description: string;
  features: string[];
  image: string;
  icon: 'code' | 'layers' | 'megaphone' | 'smartphone' | 'mapPin' | 'video' | 'palette' | 'monitor' | 'globe';
}

export const SITE_CONFIG = {
  brandFirst: 'Aditya',
  brandLast: 'Pathak',
  fullName: 'Aditya Pathak',
  roleLine: 'ADITYA PATHAK',
  statusText: 'Open to projects & work exchange',
  heroHeading: "I'm a Traveller, Creator & Digital Problem Solver.",
  heroSubtitle:
    'I build digital experiences, help businesses grow online, and explore the world through meaningful collaborations.',
  currentCity: 'KOLKATA',
  currentLocationDetail: 'Kolkata, West Bengal · India',
  openFor: 'Projects & work exchange',
  email: 'pathakumashankar41@gmail.com',
  phone: '+91 98765 43210',
  whatsappNumber: '919876543210',
  whatsappPrefill: "Hi Aditya! I saw your portfolio and would love to discuss a project / collaboration.",
  portraitImage: '/images/hero-portrait.jpg',
};

export const DIARY_MOMENTS: DiaryMoment[] = [
  {
    id: 'himalayan-ridge-dawn',
    title: 'First Light Above the Valley',
    subtitle: 'SUNRISE RIDGES',
    location: 'Sandakphu Trail, Eastern Himalayas',
    date: 'November 2026',
    image: '/images/journal-bg.jpg',
    caption:
      'Golden light slowly warming layered Himalayan ridges and distant stone arches while prayer flags fluttered overhead.',
    camera: 'Sony Alpha · 35mm',
  },
  {
    id: 'work-with-view',
    title: 'Work With a View',
    subtitle: 'HOMESTAY MORNINGS',
    location: 'Darjeeling Hills, West Bengal',
    date: 'October 2026',
    image: '/images/diary-work-view.jpg',
    caption:
      'Shipping a client landing page from a cedar balcony with valley clouds rolling right beneath my coffee mug.',
    camera: 'Shot on mobile · Edited in Lightroom',
  },
  {
    id: 'misty-river-dusk',
    title: 'Hooghly Golden Hour',
    subtitle: 'RIVER CROSSINGS',
    location: 'Howrah, Kolkata',
    date: 'December 2026',
    image: '/images/kolkata-howrah.jpg',
    caption:
      'The gentle rhythm of evening ferries gliding beneath steel arches as the city lights began to flicker on.',
    camera: 'Sony Alpha · 50mm',
  },
  {
    id: 'pine-forest-trail',
    title: 'Cedar & Silence',
    subtitle: 'FOREST WALKS',
    location: 'Meghalaya Highlands',
    date: 'September 2026',
    image: '/images/diary-forest.jpg',
    caption:
      'Early morning sunbeams cutting through damp moss and tall pines on a quiet detour between remote stays.',
    camera: '35mm · f/2.8',
  },
  {
    id: 'mountain-railway',
    title: 'Chasing the Toy Train',
    subtitle: 'MOUNTAIN RAILWAYS',
    location: 'Ghum Loop, Eastern Himalayas',
    date: 'August 2026',
    image: '/images/hero-train.jpg',
    caption:
      'Steam curling into the mist as the heritage locomotive curved across the stone viaduct surrounded by tea gardens.',
    camera: 'Sony Alpha · 24mm',
  },
  {
    id: 'heritage-reflection',
    title: 'Marble & Still Water',
    subtitle: 'KOLKATA HERITAGE',
    location: 'Victoria Memorial, Kolkata',
    date: 'December 2026',
    image: '/images/kolkata-victoria.jpg',
    caption:
      'A calm morning walk past the white marble dome mirroring itself in the gardens before the city rush.',
    camera: 'Sony Alpha · 28mm',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'kolkata-scooty-bike-training',
    title: 'Kolkata Scooty & Bike Training',
    category: 'Websites & Landing Pages',
    badge: 'Live Website',
    summary:
      'High-converting local business website with WhatsApp enquiry flow, batch schedules, and local SEO setup for a driving school in Kolkata.',
    description:
      'Built a fast, mobile-first website and local marketing funnel for a trusted two-wheeler training academy in Kolkata so students can check courses, timings, and book trial sessions directly on WhatsApp.',
    challenge:
      'The academy relied entirely on word-of-mouth and missed dozens of daily student enquiries due to slow replies and no clear online pricing or course structure.',
    solution:
      'Designed a clean conversion-focused website with course comparisons, transparent fee cards, student testimonials, Google Business Profile optimization, and one-tap WhatsApp booking.',
    impact: ['3.2x more monthly student enquiries', 'Under 1.2s mobile load time', 'Top 3 local map pack ranking'],
    deliverables: ['Responsive Website', 'WhatsApp Lead Funnel', 'Google Business Setup', 'Basic On-Page SEO'],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Netlify'],
    image: '/images/kolkata-howrah.jpg',
    liveUrl: 'https://adityatraveltech.lovable.app/',
    year: '2026',
    client: 'Kolkata Scooty Bike Training',
    featured: true,
  },
  {
    id: 'aditya-travel-tech',
    title: 'Aditya Travel Tech Portfolio',
    category: 'Websites & Landing Pages',
    badge: 'Live Website',
    summary:
      'Editorial travel-inspired personal portfolio combining project case studies, interactive travel diary, services showcase, and work exchange enquiries.',
    description:
      'Crafted a signature digital home that blends moody Himalayan aesthetics with warm cream editorial sections, interactive modals, and frictionless client enquiry routing.',
    challenge:
      'Most freelancer portfolios look generic and fail to communicate personality alongside technical and marketing capabilities.',
    solution:
      'Paired deep forest-green editorial design with storytelling modules—interactive travel moments carousel, live location postcard, service enquiry pre-selection, and direct WhatsApp integration.',
    impact: ['Unified brand identity across web & social', 'Direct work-exchange inbound requests', 'Interactive 3D diary carousel'],
    deliverables: ['UI/UX Design', 'Interactive Frontend', 'Story Carousel', 'Enquiry System'],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    image: '/images/hero-train.jpg',
    liveUrl: 'https://adityatraveltech.lovable.app/',
    year: '2026',
    client: 'Personal Brand',
    featured: true,
  },
  {
    id: 'himalayan-stay-booking-funnel',
    title: 'Cloudmist Homestay & Meta Ads',
    category: 'Marketing & Ads',
    badge: 'Campaign & Web',
    summary:
      'Direct-booking landing page paired with targeted Facebook & Instagram ad creatives for a boutique mountain homestay.',
    description:
      'Helped a hillside stay reduce OTA commission dependency by pairing a scenic landing page with high-trust video reels and hyper-targeted weekend traveller Meta campaigns.',
    challenge:
      'Over 80% of bookings came through aggregator apps charging heavy commissions, with weak weekday occupancy.',
    solution:
      'Produced scenic reel scripts, poster creatives, and a direct-booking enquiry page backed by geo-targeted Meta ads focused on Kolkata and Siliguri weekend travellers.',
    impact: ['42% lift in direct WhatsApp bookings', 'Lower cost per qualified enquiry', 'Consistent Instagram visual identity'],
    deliverables: ['Landing Page', 'Meta Ads Setup', 'Ad Creatives', 'Reel Storyboards'],
    techStack: ['Meta Ads Manager', 'React', 'Canva', 'AI Video Workflows'],
    image: '/images/diary-work-view.jpg',
    year: '2026',
    client: 'Hospitality Client (Demo Case)',
    featured: true,
  },
  {
    id: 'leadflow-mini-crm',
    title: 'LeadFlow Local Business CRM',
    category: 'CRM & Tools',
    badge: 'Web App',
    summary:
      'Clean internal admin dashboard to track incoming leads, follow-up dates, WhatsApp status, and monthly conversions.',
    description:
      'Created a lightweight CRM and enquiry tracker built specifically for small service businesses and coaching centers that find enterprise tools overly complex.',
    challenge:
      'Teams were losing track of leads scattered across spreadsheets, sticky notes, and personal WhatsApp chats.',
    solution:
      'Built a fast responsive dashboard with stage filters, quick follow-up notes, role-based login, and real-time database sync.',
    impact: ['Zero missed follow-up enquiries', 'Instant status visibility for owners', 'Mobile-friendly daily check-ins'],
    deliverables: ['Admin Dashboard', 'Database Schema', 'Auth & Access Control', 'Deployment'],
    techStack: ['React', 'Supabase', 'PostgreSQL', 'TypeScript'],
    image: '/images/work-exchange-bg.jpg',
    year: '2026',
    client: 'Internal Product',
    featured: false,
  },
  {
    id: 'heritage-cafe-brand-pack',
    title: 'Bungalow Café Social & Print Pack',
    category: 'Creative & Design',
    badge: 'Brand & Social',
    summary:
      'Print-ready menu cards, promotional posters, and a 30-day Instagram content system for an independent café.',
    description:
      'Refreshed the café’s visual presence both inside the store and online with warm editorial typography, seasonal drink posters, and engaging short-form reels.',
    challenge:
      'Inconsistent posting and outdated menus made it difficult to attract young travellers and remote workers.',
    solution:
      'Delivered a cohesive brand template kit, refreshed Google Business photos, and a structured content calendar built for quick weekly execution.',
    impact: ['Consistent 4x/week social presence', 'Higher weekend walk-ins from Maps', 'Cohesive print & digital branding'],
    deliverables: ['Menu Design', 'Poster Set', 'Content Calendar', 'GMB Optimization'],
    techStack: ['Canva', 'AI Creative Tools', 'Google Business Profile'],
    image: '/images/diary-forest.jpg',
    year: '2026',
    client: 'Café Partner (Demo Case)',
    featured: false,
  },
  {
    id: 'banaras-ghat-guide',
    title: 'Varanasi Heritage Walks Guide',
    category: 'Websites & Landing Pages',
    badge: 'Landing Page',
    summary:
      'Story-driven walking tour page highlighting dawn boat rides, temple routes, photography tips, and instant booking.',
    description:
      'Designed an atmospheric micro-site for guided morning heritage walks along the ghats, combining crisp storytelling with simple slot requests.',
    challenge:
      'Travellers struggled to compare morning walk routes and trusted meeting points from plain text messages.',
    solution:
      'Built a serene visual itinerary with stop-by-stop timelines, FAQs, and mobile-friendly enquiry buttons.',
    impact: ['Clearer itinerary communication', 'Faster booking confirmation', 'High mobile engagement'],
    deliverables: ['Landing Page', 'Copywriting', 'Mobile UX', 'Analytics Setup'],
    techStack: ['React', 'Tailwind CSS', 'Netlify'],
    image: '/images/journal-bg.jpg',
    year: '2026',
    client: 'Travel Collective (Demo Case)',
    featured: false,
  },
];

export const TOOLKIT_GROUPS = [
  {
    title: 'Development',
    description: 'Building digital experiences that are fast, responsive and user-friendly.',
    icon: 'code' as const,
    items: [
      'React and React Native',
      'TypeScript, HTML and CSS',
      'Responsive Website Development',
      'Landing Page Development',
      'Admin Dashboard Development',
    ],
  },
  {
    title: 'Backend & Tools',
    description: 'Reliable backends, deployment and tools for real-world projects.',
    icon: 'database' as const,
    items: [
      'Supabase and PostgreSQL',
      'Firebase',
      'Git and GitHub',
      'Netlify Deployment',
      'API Integration and Debugging',
    ],
  },
  {
    title: 'Marketing',
    description: 'Helping brands grow with performance marketing and digital presence.',
    icon: 'megaphone' as const,
    items: [
      'Meta Ads',
      'Facebook Ads and Instagram Ads',
      'Social Media Management',
      'Google Business Profile and Local Listings',
    ],
  },
  {
    title: 'Creative',
    description: 'Design, content and AI-powered visuals that communicate and convert.',
    icon: 'palette' as const,
    items: [
      'Ad Creative Design',
      'AI-Assisted Video Ads and Creative Workflows',
      'Canva and Poster Design',
    ],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    category: 'DEVELOPMENT',
    title: 'Website Development',
    description: 'Fast, responsive websites built to be easy to manage.',
    features: ['Responsive design', 'Admin-ready content', 'Deployment'],
    image: '/images/diary-work-view.jpg',
    icon: 'code',
  },
  {
    number: '02',
    category: 'DEVELOPMENT',
    title: 'Landing Page Development',
    description: 'Focused pages designed around a single clear action.',
    features: ['Conversion-focused layout', 'Enquiry form', 'Basic SEO'],
    image: '/images/hero-train.jpg',
    icon: 'layers',
  },
  {
    number: '03',
    category: 'MARKETING',
    title: 'Meta Ads — Facebook and Instagram',
    description: 'Campaign setup and ad creatives for Facebook and Instagram.',
    features: ['Campaign setup', 'Audience planning', 'Ad creatives'],
    image: '/images/diary-bg.jpg',
    icon: 'megaphone',
  },
  {
    number: '04',
    category: 'MARKETING',
    title: 'Social Media Management',
    description: 'Consistent posting and a cleaner presence across your channels.',
    features: ['Content calendar', 'Post design', 'Profile clean-up'],
    image: '/images/diary-forest.jpg',
    icon: 'smartphone',
  },
  {
    number: '05',
    category: 'MARKETING',
    title: 'Google Business Profile and Local Listings',
    description: 'Get found locally with a complete, accurate listing.',
    features: ['Profile setup', 'Photos & details', 'Listing review'],
    image: '/images/kolkata-howrah.jpg',
    icon: 'mapPin',
  },
  {
    number: '06',
    category: 'CREATIVE',
    title: 'AI Video Ads and Promotional Creatives',
    description: 'Short promotional videos made with AI-assisted workflows.',
    features: ['Script', 'AI-assisted video', 'Formats for social'],
    image: '/images/journal-bg.jpg',
    icon: 'video',
  },
  {
    number: '07',
    category: 'CREATIVE',
    title: 'Posters and Graphic Design',
    description: 'Posters, menus and print or social graphics.',
    features: ['Poster design', 'Social graphics', 'Print-ready files'],
    image: '/images/kolkata-victoria.jpg',
    icon: 'palette',
  },
  {
    number: '08',
    category: 'DEVELOPMENT',
    title: 'CRM Tools and Admin Dashboards',
    description: 'Simple internal tools to manage leads, bookings or content.',
    features: ['Custom dashboard', 'Database setup', 'Login & access'],
    image: '/images/work-exchange-bg.jpg',
    icon: 'monitor',
  },
  {
    number: '09',
    category: 'SUPPORT',
    title: 'Website Maintenance and Digital Presence Support',
    description: 'Ongoing updates, fixes and small improvements.',
    features: ['Content updates', 'Bug fixes', 'Monthly check-ins'],
    image: '/images/cta-road-bg.jpg',
    icon: 'globe',
  },
];

export const JOURNEY_STORIES: JourneyStory[] = [
  {
    id: 'kolkata-ferry-notes',
    title: 'Slow Mornings & Steel Bridges in Kolkata',
    location: 'Kolkata, West Bengal',
    date: 'December 2026',
    readTime: '4 min read',
    tag: 'CURRENT BASE',
    image: '/images/kolkata-howrah.jpg',
    excerpt:
      'Between client sprints, chai cups at wooden river jetties, and evening walks beside Victoria Memorial — how Kolkata became my favorite base to build from.',
    paragraphs: [
      'Every city teaches you a different pace of working. Kolkata runs on unhurried conversations, sudden afternoon monsoons, and kulhad chai that appears exactly when your brain needs a reset.',
      'My days here usually begin early near the Hooghly River before the bridge hum grows loud. Watching ferries glide under Howrah’s steel ribs gives me the quiet focus I normally only find in the mountains.',
      'Between morning shoots and client calls, I spent the past few weeks helping local businesses tighten their online presence—building fast landing pages, cleaning up Google Maps listings, and crafting ads that actually sound human.',
    ],
    highlights: ['Sunrise ferry ride at Howrah Jetty', 'Victoria Memorial morning loop', 'Local client collaborations'],
  },
  {
    id: 'darjeeling-workation',
    title: 'Building Websites Above the Clouds',
    location: 'Darjeeling & Kurseong',
    date: 'October 2026',
    readTime: '5 min read',
    tag: 'WORK EXCHANGE',
    image: '/images/diary-work-view.jpg',
    excerpt:
      'A three-week skill trade in the Eastern Himalayas: refreshing a family homestay’s digital presence in exchange for mist-filled mornings and home-cooked thukpa.',
    paragraphs: [
      'Good Wi-Fi, a wooden balcony table, and a ridge full of tea gardens—that’s genuinely the best studio I have ever worked from.',
      'In exchange for my stay, I rebuilt the homestay’s photo library, optimized their Google Business Profile, and designed a simple direct-booking flow so guests could reach the hosts on WhatsApp without paying commission.',
      'Work exchange reminds me why I love combining travel with tech: when both sides genuinely value what they bring to the table, work stops feeling like a transaction.',
    ],
    highlights: ['3-week homestay collaboration', 'Direct booking & GMB overhaul', 'Toy train loop photography'],
  },
  {
    id: 'varanasi-dawn-diary',
    title: 'First Light Across the Ghats of Varanasi',
    location: 'Varanasi, Uttar Pradesh',
    date: 'November 2026',
    readTime: '4 min read',
    tag: 'TRAVEL DIARY',
    image: '/images/journal-bg.jpg',
    excerpt:
      'Long before notifications wake up, the river is already glowing amber. Notes from a quiet sunrise boat ride and the stories waiting on every stone step.',
    paragraphs: [
      'I reached the ghats at 5:15 AM when the sky was still deep indigo and only temple bells carried across the water. Within twenty minutes, the horizon turned soft copper and every spire caught the glow.',
      'Travelling with a laptop teaches you when to close the lid. Varanasi asked for full attention—slow walks through narrow lanes, observing light bounce off weathered walls, and talking with people whose families have worked by the river for generations.',
    ],
    highlights: ['5:15 AM boat departure', 'Golden hour street photography', 'Offline creative reset'],
  },
];

export const WORK_EXCHANGE_PILLARS = [
  { label: 'Website & Digital Support', icon: 'laptop' as const },
  { label: 'Content & Video Creation', icon: 'video' as const },
  { label: 'Marketing Support', icon: 'megaphone' as const },
  { label: 'Design & Creatives', icon: 'palette' as const },
  { label: 'Operations Help', icon: 'settings' as const },
];
