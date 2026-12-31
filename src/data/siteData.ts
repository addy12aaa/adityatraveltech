export interface DiaryMoment {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  image: string;
  caption: string;
  objectPosition?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  kind: 'live' | 'playstore' | 'github' | 'admin';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Websites & Platforms' | 'Mobile Apps' | 'POS & Systems';
  badge: string;
  ecosystem?: string;
  summary: string;
  description: string;
  challenge: string;
  solution: string;
  impact: string[];
  deliverables: string[];
  techStack: string[];
  image: string;
  links: ProjectLink[];
  year: string;
  developer: string;
  featured?: boolean;
  posFeatures?: string[];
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
    'I build real-world websites, Android apps, hyperlocal delivery platforms, and restaurant POS billing systems — while exploring India through meaningful collaborations.',
  currentCity: 'KOLKATA',
  currentLocationDetail: 'Kolkata, West Bengal · India',
  openFor: 'Projects & work exchange',
  email: 'addy12aaa@gmail.com',
  phone: '+91 74494 43669',
  whatsappNumber: '917449443669',
  instagramHandle: 'aditya.traveltech',
  instagramUrl: 'https://instagram.com/aditya.traveltech',
  githubUrl: 'https://github.com/addy12aaa',
  whatsappPrefill:
    'Hi Aditya! I saw your portfolio (adityatraveltech.vercel.app) and would love to discuss a project or barter collaboration.',
  portraitImage: '/images/real/hero-chai.jpg',
};

export const DIARY_MOMENTS: DiaryMoment[] = [
  {
    id: 'darjeeling-hills',
    title: 'Morning in Darjeeling',
    subtitle: 'HILL STATION DIARY',
    location: 'Darjeeling, West Bengal',
    image: '/images/real/darjeeling-view.jpg',
    caption: 'Crisp mountain air, clear blue skies, and a fresh perspective between building products.',
    objectPosition: '50% 18%',
  },
  {
    id: 'creator-lens',
    title: 'Behind the Lens',
    subtitle: 'CONTENT & CREATOR LIFE',
    location: 'On The Road, India',
    image: '/images/real/aditya-camera.jpg',
    caption: 'Shooting real visuals for stays, cafes, and travel stories while freelancing remotely.',
    objectPosition: '50% 22%',
  },
  {
    id: 'gangtok-night',
    title: 'Cold Nights in Gangtok',
    subtitle: 'SIKKIM JOURNEY',
    location: 'MG Marg, Gangtok, Sikkim',
    image: '/images/real/gangtok-night.jpg',
    caption: 'Evening strolls along Gangtok’s lively mountain streets in winter layers.',
    objectPosition: '50% 20%',
  },
  {
    id: 'ujjain-mahakal',
    title: 'Dusk at Mahakal Ghat',
    subtitle: 'UJJAIN EVENINGS',
    location: 'Ujjain, Madhya Pradesh',
    image: '/images/real/ujjain-mahakal.jpg',
    caption: 'Glowing lights reflecting across quiet river water after sunset.',
    objectPosition: '50% 25%',
  },
  {
    id: 'sikkim-snow',
    title: 'Chasing Snow & Altitude',
    subtitle: 'EASTERN HIMALAYAS',
    location: 'High Altitude Trail, Sikkim',
    image: '/images/real/sikkim-snow.jpg',
    caption: 'Frozen mountain streams, icy wind, and the thrill of taking work far from ordinary desks.',
    objectPosition: '50% 25%',
  },
  {
    id: 'waterfall-trail',
    title: 'Into the Waterfall',
    subtitle: 'SLOW TRAVEL',
    location: 'Himalayan Foothills',
    image: '/images/real/waterfall-trail.jpg',
    caption: 'Stepping away from screens to recharge where water cuts through green stone valleys.',
    objectPosition: '50% 35%',
  },
  {
    id: 'varanasi-ghat',
    title: 'Quiet Hours on the Ganga',
    subtitle: 'VARANASI GHATS',
    location: 'Varanasi, Uttar Pradesh',
    image: '/images/real/varanasi-ghat.jpg',
    caption: 'Boats resting along timeless river steps on a calm morning in Banaras.',
    objectPosition: '50% 22%',
  },
  {
    id: 'peace-pagoda',
    title: 'Japanese Peace Pagoda',
    subtitle: 'DARJEELING TRAILS',
    location: 'Darjeeling, West Bengal',
    image: '/images/real/peace-pagoda.jpg',
    caption: 'Silent cedar forests and white stupa peaks high above the hill town.',
    objectPosition: '50% 20%',
  },
  {
    id: 'river-ghat-boats',
    title: 'Yellow Boats & Temple Banks',
    subtitle: 'HERITAGE RIVERS',
    location: 'Central India Riverfront',
    image: '/images/real/river-ghat-boats.jpg',
    caption: 'Monsoon clouds hovering over colorful river boats and temple spires.',
    objectPosition: '50% 50%',
  },
  {
    id: 'mayapur-temple',
    title: 'Calm Mornings at Mayapur',
    subtitle: 'WEST BENGAL',
    location: 'Mayapur, West Bengal',
    image: '/images/real/mayapur-temple.jpg',
    caption: 'Clear winter sunlight against white marble domes and palm trees.',
    objectPosition: '50% 20%',
  },
  {
    id: 'coastline-walk',
    title: 'By the Quiet Shore',
    subtitle: 'COASTAL BREAK',
    location: 'India Coastline',
    image: '/images/real/coastline-walk.jpg',
    caption: 'Salty breeze, hazy horizon, and resetting before the next product sprint.',
    objectPosition: '50% 22%',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'freshrush-website',
    title: 'FreshRush — Hyperlocal Delivery Website',
    category: 'Websites & Platforms',
    badge: 'Live Website',
    ecosystem: 'FreshRush Ecosystem',
    summary:
      'Live hyperlocal delivery storefront serving food, groceries, veggies, fish, chicken & bakery in 18–20 minutes across Howrah (PIN 711310).',
    description:
      'Built the complete customer-facing web platform for FreshRush (freshrush.in), connecting local kitchens and verified neighbourhood shops with fast doorstep ordering, category browsing, live dispatch status, order alerts, and integrated POS billing.',
    challenge:
      'Local grocery stores and kitchens in Howrah lacked a unified, fast-loading digital storefront capable of competing with large delivery apps without losing control over pricing and margins.',
    solution:
      'Developed a high-speed dark-themed web storefront supporting multi-category search (Food, Grocery, Veggies, Fish, Chicken, Bakery), PIN-code delivery checks, sponsored partner banners, instant cart flow, and real-time backend sync.',
    impact: [
      'Live at freshrush.in (18–20 min local delivery)',
      '6 product categories & verified local partner stores',
      'Connected directly to Admin, Rider & POS backend',
    ],
    deliverables: [
      'Customer Web Storefront',
      'Category & Search Engine',
      'PIN-based Delivery Check',
      'Order Alert & Dispatch Sync',
      'Partner Banner System',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js / Backend API'],
    image: '/images/projects/freshrush-website.jpg',
    links: [
      { label: 'Visit freshrush.in', url: 'https://freshrush.in', kind: 'live' },
      { label: 'Admin Web Panel', url: 'https://fresh-run-admin-gold.vercel.app', kind: 'admin' },
    ],
    year: '2026',
    developer: 'Aditya Pathak Apps',
    featured: true,
  },
  {
    id: 'freshrush-customer-app',
    title: 'FreshRush — Customer Android App',
    category: 'Mobile Apps',
    badge: 'Play Store · 50+ Installs',
    ecosystem: 'FreshRush Ecosystem',
    summary:
      'Published Google Play Store app for fast 20-minute ordering of meals, groceries, fresh cuts, veggies, and bakery items with live tracking.',
    description:
      'Designed, built, and published the FreshRush Customer App on Google Play under Aditya Pathak Apps. Customers browse nearby verified shops (like Bauria Green Kitchen), place orders in seconds, and track deliveries live on an integrated map.',
    challenge:
      'Mobile shoppers needed a lightweight, reliable Android app with smooth location selection, clear delivery ETAs, and live order tracking even on average mobile networks.',
    solution:
      'Built a fast React Native Android app connected to the FreshRush backend with instant menu loading, live map tracking, location picker, category filters, and push-ready order status updates.',
    impact: [
      'Published on Google Play Store (50+ Downloads)',
      'Real-time delivery map & partner store listings',
      'Seamless sync with FreshRush Web & Admin apps',
    ],
    deliverables: [
      'Android Customer App',
      'Live Map Order Tracking',
      'Multi-Shop Store Pages',
      'Google Play Release & Listing',
    ],
    techStack: ['React Native', 'TypeScript', 'Maps Integration', 'REST API'],
    image: '/images/projects/freshrush-app.jpg',
    links: [
      {
        label: 'Google Play Store',
        url: 'https://play.google.com/store/apps/details?id=com.freshrush.customer',
        kind: 'playstore',
      },
      { label: 'Source Code', url: 'https://github.com/addy12aaa/FreshRun', kind: 'github' },
    ],
    year: '2026',
    developer: 'Aditya Pathak Apps',
    featured: true,
  },
  {
    id: 'freshrush-admin-app',
    title: 'FreshRush Admin — Store App & Web Panel',
    category: 'Mobile Apps',
    badge: 'Play Store + Web Admin',
    ecosystem: 'FreshRush Ecosystem',
    summary:
      'Merchant & platform control app (Google Play + Next.js web panel) for live orders, store online/offline status, products, and payouts.',
    description:
      'Complete operations toolkit for FreshRush partner stores and admins. Includes both a published Android Admin App on Google Play and a live Next.js Admin Web Panel to accept/reject orders, manage product listings and images, toggle shop availability, and track daily payouts.',
    challenge:
      'Shop owners needed a dead-simple mobile control panel to manage incoming orders on the counter without relying on desktop computers.',
    solution:
      'Shipped both a dedicated Play Store Admin App (com.freshrunadmin) and a responsive Next.js web dashboard featuring instant order alerts, one-tap Online/Offline switch, quick product creation, and payout balance tracking.',
    impact: [
      'Live on Google Play Store (com.freshrunadmin)',
      'Paired with Next.js Admin Web Panel on Vercel',
      'Real-time order acceptance, menu & payout control',
    ],
    deliverables: [
      'Android Admin App (Play Store)',
      'Next.js Admin Web Panel',
      'Product & Photo Manager',
      'Order Alert & Payout Tracker',
    ],
    techStack: ['React Native', 'Next.js', 'TypeScript', 'Vercel'],
    image: '/images/projects/freshrush-admin.jpg',
    links: [
      {
        label: 'Play Store App',
        url: 'https://play.google.com/store/apps/details?id=com.freshrunadmin',
        kind: 'playstore',
      },
      { label: 'Admin Web Panel', url: 'https://fresh-run-admin-gold.vercel.app', kind: 'admin' },
      { label: 'GitHub', url: 'https://github.com/addy12aaa/FreshRunAdminApp', kind: 'github' },
    ],
    year: '2026',
    developer: 'Aditya Pathak Apps',
    featured: true,
  },
  {
    id: 'freshrush-delivery-app',
    title: 'FreshRush Delivery — Rider Partner App',
    category: 'Mobile Apps',
    badge: 'Rider Dispatch App',
    ecosystem: 'FreshRush Ecosystem',
    summary:
      'Dedicated Android delivery partner app powering pickup alerts, route navigation, live dispatch status, and order completion for FreshRush riders.',
    description:
      'Engineered the delivery partner mobile app completing the 4-part FreshRush ecosystem (Website + Customer App + Admin App + Rider App). Riders receive pickup assignments, navigate from verified stores to customers, and update live delivery milestones in real time.',
    challenge:
      'Coordinating 18–20 minute hyperlocal deliveries requires clear pickup/drop instructions, fast status updates, and reliable backend synchronization with both stores and customers.',
    solution:
      'Built a focused, distraction-free rider workflow with instant order notifications, pickup/drop checklist, delivery status toggles, and live backend integration.',
    impact: [
      'Completes end-to-end 4-app FreshRush platform',
      'Real-time pickup & doorstep status updates',
      'Open source mobile codebase on GitHub',
    ],
    deliverables: [
      'Delivery Partner Mobile App',
      'Pickup & Drop Flow',
      'Live Status Synchronization',
      'Backend Dispatch Integration',
    ],
    techStack: ['React Native', 'TypeScript', 'REST API', 'GitHub'],
    image: '/images/projects/freshrush-website.jpg',
    links: [
      { label: 'GitHub Repo', url: 'https://github.com/addy12aaa/FreshRunDelivery', kind: 'github' },
      { label: 'FreshRush Platform', url: 'https://freshrush.in', kind: 'live' },
    ],
    year: '2026',
    developer: 'Aditya Pathak Apps',
    featured: true,
  },
  {
    id: 'travoxa-website',
    title: 'Travoxa — AI Travel & Discovery Website',
    category: 'Websites & Platforms',
    badge: 'Live Website',
    ecosystem: 'Travoxa Startup',
    summary:
      'Flagship web platform for Travoxa ("Discover India’s Hidden Wonders") featuring curated tours, Travoxa AI planning, Backpackers hub, Travoxa Circle & free itinerary enquiries.',
    description:
      'Built the full web platform for Travoxa (travoxa.vercel.app) — a modern travel startup platform helping travellers discover hidden destinations across India, plan trips with Travoxa AI, join backpacker crews, read travel blogs, and request personalized itineraries within 24 hours.',
    challenge:
      'Indian travellers often rely on scattered blogs and outdated tour PDFs without an engaging, AI-powered platform built around modern discovery and community travel.',
    solution:
      'Designed a crisp, editorial-grade travel web app combining full-bleed hero storytelling, category discovery menus (Tour, Travoxa AI, Discovery, Backpackers, Explore, Travoxa Circle, Blog), user login, and a frictionless free enquiry card.',
    impact: [
      'Live web platform at travoxa.vercel.app',
      'Paired with published Travoxa Android App on Play Store',
      'Personalized 24-hour itinerary enquiry funnel',
    ],
    deliverables: [
      'Startup Web Platform',
      'Travoxa AI Discovery Flow',
      'Backpacker & Circle Sections',
      'Free Itinerary Enquiry Funnel',
      'User Auth / Login UX',
    ],
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    image: '/images/projects/travoxa-website.jpg',
    links: [
      { label: 'Visit travoxa.vercel.app', url: 'https://travoxa.vercel.app', kind: 'live' },
      {
        label: 'Play Store App',
        url: 'https://play.google.com/store/apps/details?id=com.travoxa.app',
        kind: 'playstore',
      },
    ],
    year: '2026',
    developer: 'Aditya Pathak Apps',
    featured: true,
  },
  {
    id: 'travoxa-app',
    title: 'Travoxa: Your AI Trip Planner',
    category: 'Mobile Apps',
    badge: 'Play Store · 10+ Installs',
    summary:
      'Published AI-powered travel discovery and trip planning Android app featuring smart exploration, curated tours, and slow-travel crews.',
    description:
      'Built and published Travoxa on the Google Play Store under Aditya Pathak Apps. Designed for modern travellers who want to discover places effortlessly using AI, explore featured tours, and join curated slow-travel groups led by real hosts.',
    challenge:
      'Planning a trip across multiple tabs, blogs, and maps overwhelms travellers who simply want personalized inspiration and actionable itineraries in one clean app.',
    solution:
      'Created an intuitive travel mobile app combining AI-assisted exploration ("Discover. Plan. Go."), featured tour discovery, personalized home dashboard, and curated host-led travel crews.',
    impact: [
      'Live on Google Play Store (com.travoxa.app)',
      '10+ early organic downloads & 3+ rated',
      'AI-first trip discovery & slow-travel community UX',
    ],
    deliverables: [
      'Android App (Play Store)',
      'AI Exploration Workflow',
      'Featured Tours Discovery',
      'UI/UX & Play Store Graphics',
    ],
    techStack: ['React Native', 'TypeScript', 'AI Integration', 'Google Play'],
    image: '/images/projects/travoxa-playstore.jpg',
    links: [
      {
        label: 'Google Play Store',
        url: 'https://play.google.com/store/apps/details?id=com.travoxa.app',
        kind: 'playstore',
      },
    ],
    year: '2026',
    developer: 'Aditya Pathak Apps',
    featured: true,
  },
  {
    id: 'musafir-cafe-pos',
    title: 'Musafir Cafe — Website & Restaurant POS Billing',
    category: 'POS & Systems',
    badge: 'Live Site + POS Billing',
    summary:
      'Editorial cafe website paired with a full restaurant POS & billing system — table orders, digital menu, itemized bills, kitchen flow & CRM.',
    description:
      'Designed and built both the public brand website for Musafir Cafe ("The Journey of Good Food" — musafircafe.vercel.app) AND an integrated restaurant-grade POS & billing application for day-to-day counter operations, digital menus, order management, and customer tracking.',
    challenge:
      'Cafes and restaurants typically have to juggle a separate marketing website, a static menu PDF, and expensive third-party billing software that never syncs together.',
    solution:
      'Delivered an all-in-one setup: a warm, mobile-first cafe website with menu, offers, gallery & directions, paired with a real React/TypeScript POS billing system built like a restaurant counter console for fast order punching, table/takeaway billing, itemized receipts, and CRM modules.',
    impact: [
      'Public cafe site live at musafircafe.vercel.app',
      'Built-in Restaurant POS, Billing & Digital Menu',
      'Clean CRM module for repeat guest management',
    ],
    deliverables: [
      'Cafe Brand Website',
      'Restaurant POS & Billing App',
      'Digital Menu Management',
      'Itemized Receipt / Invoice Flow',
      'CRM & Customer Records',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vercel'],
    image: '/images/projects/musafir-cafe.jpg',
    links: [
      { label: 'Visit Live Website', url: 'https://musafircafe.vercel.app', kind: 'live' },
    ],
    posFeatures: [
      'Table & Takeaway Order Punching',
      'Itemized Restaurant Billing & Totals',
      'Digital Menu with Categories & Prices',
      'Counter-ready Fast Touch Interface',
      'Built-in CRM & Order History',
      'Paired with Public Brand Website',
    ],
    year: '2026',
    developer: 'Aditya Pathak',
    featured: true,
  },
  {
    id: 'kryze-fashion',
    title: 'KRYZE — Royal Luxury Fashion Storefront',
    category: 'Websites & Platforms',
    badge: 'Live E-Commerce',
    summary:
      'Flagship luxury fashion storefront ("Maison Kryze") featuring Men & Women collections, pure leather, linen & Giza cotton showcases, quick view, cart, wishlist & multi-currency checkout.',
    description:
      'Designed and built the flagship web storefront for KRYZE (kryze-fashion.vercel.app) — a royal luxury fashion experience crafted around full-grain leather, Belgian flax linen, and Giza cotton. Includes a full-bleed campaign hero carousel, dual Men & Women house navigation, product quick view, search modal, wishlist, cart drawer, checkout flow, account modal, and currency switcher.',
    challenge:
      'Luxury apparel stores need editorial, campaign-grade visual storytelling without sacrificing smooth e-commerce navigation, fast browsing, or mobile checkout usability.',
    solution:
      'Built a dark obsidian-and-gold Vite + React + TypeScript storefront with interactive product quick views, real-time search, slide-over cart and wishlist drawers, reviews, fabric stories, and multi-currency price formatting.',
    impact: [
      'Live production storefront at kryze-fashion.vercel.app',
      'Full Men & Women shopping UX: cart, wishlist & checkout',
      'Campaign-grade responsive design & multi-currency support',
    ],
    deliverables: [
      'Luxury Brand Storefront',
      'Campaign Hero Carousel',
      'Product Quick View & Search',
      'Cart, Wishlist & Checkout UI',
      'Fabric Story & Reviews Sections',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vercel'],
    image:
      'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=1200&q=80',
    links: [
      { label: 'Visit kryze-fashion', url: 'https://kryze-fashion.vercel.app', kind: 'live' },
      { label: 'GitHub', url: 'https://github.com/addy12aaa/kryze-fashion', kind: 'github' },
    ],
    year: '2026',
    developer: 'Aditya Pathak',
    featured: true,
  },
  {
    id: 'yepplo-service-apartments',
    title: 'Yepplo — Service Apartments & Holiday Homes',
    category: 'Websites & Platforms',
    badge: 'Live Booking Frontend',
    summary:
      'Hospitality & holiday home booking storefront showcasing curated stays across Kolkata, Darjeeling, Shillong, Mumbai & Bangalore with search, property modals & FAQs.',
    description:
      'Built the modern booking frontend for Yepplo Service Apartments & Holiday Homes (yepplo-service-apartments.vercel.app). Travellers can browse verified stays across Kolkata (Ruby & Salt Lake), Darjeeling, Shillong, Mumbai, and Bangalore with hero search, rich property cards, detailed amenity modals, side drawer navigation, and an FAQ section.',
    challenge:
      'Service apartment guests often struggle with cluttered listing portals that hide real amenities, room types, and clear booking details on mobile devices.',
    solution:
      'Engineered a clean, fast Vite + React + TypeScript hospitality frontend featuring location-based search, structured 2BHK/3BHK/4BHK & villa cards, interactive property modals, kitchen & amenity highlights, and instant FAQ access.',
    impact: [
      'Live booking frontend at yepplo-service-apartments.vercel.app',
      'Curated multi-city stays (Kolkata, Darjeeling, Shillong, Mumbai, Bangalore)',
      'Fast mobile-first property browsing & modal inspection',
    ],
    deliverables: [
      'Hospitality Booking Frontend',
      'Hero Search & Filter UX',
      'Multi-City Property Showcase',
      'Interactive Property Detail Modals',
      'FAQ & Side Drawer Navigation',
    ],
    techStack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Vercel'],
    image: '/images/projects/yepplo-apartments.jpg',
    links: [
      {
        label: 'Visit Yepplo',
        url: 'https://yepplo-service-apartments.vercel.app',
        kind: 'live',
      },
      {
        label: 'GitHub',
        url: 'https://github.com/addy12aaa/yepplo-service-apartments',
        kind: 'github',
      },
    ],
    year: '2026',
    developer: 'Aditya Pathak',
    featured: true,
  },
  {
    id: 'budge-budge-college-alert',
    title: 'Budge Budge College Alert Dashboard',
    category: 'Websites & Platforms',
    badge: 'Live Web App',
    summary:
      'Automated college notice monitor and alert dashboard helping students track official updates, exams, and announcements without missing deadlines.',
    description:
      'Built a live Next.js monitoring and alert dashboard for Budge Budge College notices. Deployed on Vercel for fast, always-on mobile access so important academic updates, circulars, and exam notices appear in one clean, distraction-free place.',
    challenge:
      'College notice boards and traditional university websites are often slow, cluttered, and hard to check daily on mobile phones — causing students to miss crucial deadlines.',
    solution:
      'Engineered a clean Next.js dashboard deployed on Vercel that monitors notices and surfaces updates clearly with fast mobile readability and structured alert organization.',
    impact: [
      'Live production app on Vercel',
      'Fast Next.js mobile-first alert dashboard',
      'Centralized notice monitoring with zero clutter',
    ],
    deliverables: [
      'Notice Monitoring Dashboard',
      'Alert Status UI',
      'Mobile-First Web App',
      'Vercel Production Deployment',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    image: '/images/kolkata-victoria.jpg',
    links: [
      {
        label: 'Open Live Dashboard',
        url: 'https://budge-budge-college-alert.vercel.app',
        kind: 'live',
      },
    ],
    year: '2026',
    developer: 'Aditya Pathak',
    featured: true,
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
      'POS Billing & Admin Dashboards',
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
      'Vercel & Netlify Deployment',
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
    title: 'Restaurant POS, Billing & Admin Dashboards',
    description: 'Custom counter billing, digital menus, order management and CRM dashboards.',
    features: ['POS & billing', 'Database setup', 'Login & access'],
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

export const WORK_EXCHANGE_PILLARS = [
  { label: 'Website & Digital Support', icon: 'laptop' as const },
  { label: 'Content & Video Creation', icon: 'video' as const },
  { label: 'Marketing Support', icon: 'megaphone' as const },
  { label: 'Design & Creatives', icon: 'palette' as const },
  { label: 'Operations Help', icon: 'settings' as const },
];
