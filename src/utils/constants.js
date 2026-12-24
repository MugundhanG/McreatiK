/* ============================================
   Constants
   Central data store for all static content,
   split by department:
     TECH_*     — McreatiK Tech & Creative Solutions
     STUDIOS_*  — McreatiK Studios (photography)
   ============================================ */

import {
  FiGlobe,
  FiCreditCard,
  FiPenTool,
  FiFileText,
  FiRefreshCw,
  FiLayout,
  FiSearch,
  FiTool,
  FiServer,
  FiMapPin,
  FiBriefcase,
  FiClipboard,
  FiCoffee,
  FiUserCheck,
  FiCamera,
  FiHeart,
  FiUsers,
  FiCalendar,
  FiSun,
  FiAperture,
  FiGift,
  FiStar,
  FiCircle,
  FiHome,
  FiBook,
  FiActivity,
  FiScissors,
  FiShoppingBag,
  FiPlusCircle,
  FiSmartphone,
  FiTarget,
  FiZap,
  FiLifeBuoy,
  FiCheckCircle,
  FiEdit3,
  FiCode,
  FiEye,
  FiSend,
  FiMessageCircle,
  FiMessageSquare,
  FiCompass,
  FiFeather,
  FiPackage,
  FiLayers,
  FiGitMerge,
  FiBookOpen,
  FiHelpCircle,
  FiImage,
} from 'react-icons/fi'

/* Shared contact number used for WhatsApp CTAs across both departments */
export const WHATSAPP_NUMBER = '919952758545'

import portraitSessionsPhoto from '../assets/offerings/portrait-sessions.webp'
import weddingPhotographyPhoto from '../assets/offerings/wedding-photography.webp'
import prePostWeddingPhoto from '../assets/offerings/pre-post-wedding.webp'
import babyKidsOutdoorShootsPhoto from '../assets/offerings/baby-kids-outdoor-shoots.webp'
import modelOutdoorShootsPhoto from '../assets/offerings/model-outdoor-shoots.webp'
import birthdayPartiesPhoto from '../assets/offerings/birthday-parties.webp'
import allTraditionalEventsPhoto from '../assets/offerings/all-traditional-events.webp'
import ringCeremonyPhoto from '../assets/offerings/ring-ceremony.webp'
import houseWarmingPhoto from '../assets/offerings/house-warming.webp'
import photoAlbumDesignPhoto from '../assets/offerings/photo-album-design.webp'

/* =================================================
   MCREATIK TECH & CREATIVE SOLUTIONS
   ================================================= */

export const TECH_NAV_LINKS = [
  { label: 'Home', href: '/tech', type: 'page' },
  { label: 'Services', href: '/tech/services', type: 'page' },
  { label: 'Industries We Serve', href: '/tech/industries', type: 'page' },
  { label: 'Website Concepts', href: '/tech/demos', type: 'page' },
  { label: 'Our Process', href: '/tech#process', type: 'anchor' },
  { label: 'About Us', href: '/tech#about', type: 'anchor' },
  { label: 'Blog', href: '/tech/blog', type: 'page' },
  { label: 'FAQs', href: '/tech/faq', type: 'page' },
  { label: 'Contact Us', href: '/tech#contact', type: 'anchor' },
]

/* Grouped version of TECH_NAV_LINKS for the Tech navbar's dropdowns.
   TECH_NAV_LINKS stays flat — the Tech footer and the Home navbar's Tech
   menu still use it. A group's own label links to its first item. */
export const TECH_NAV_GROUPS = [
  { label: 'Home', href: '/tech' },
  {
    label: 'Services',
    href: '/tech/services',
    items: [
      { label: 'Services', href: '/tech/services', type: 'page', icon: FiLayers, description: 'Websites, SEO, branding and more' },
      { label: 'Industries We Serve', href: '/tech/industries', type: 'page', icon: FiBriefcase, description: 'Clinics, coaching, retail, travel & more' },
      { label: 'Our Process', href: '/tech#process', type: 'anchor', icon: FiGitMerge, description: 'How we take you from idea to launch' },
    ],
  },
  { label: 'Our Work', href: '/tech/demos' },
  {
    label: 'Resources',
    href: '/tech/blog',
    items: [
      { label: 'Blog', href: '/tech/blog', type: 'page', icon: FiBookOpen, description: 'Guides on websites and online growth' },
      { label: 'FAQs', href: '/tech/faq', type: 'page', icon: FiHelpCircle, description: 'Pricing, timelines and how we work' },
    ],
  },
  { label: 'About Us', href: '/tech#about' },
  { label: 'Contact Us', href: '/tech#contact' },
]

export const TECH_TARGET_INDUSTRIES = [
  {
    icon: FiActivity,
    title: 'Dental Clinics',
    description: 'Professional websites that showcase treatments, doctors and facilities, and make appointment enquiries easier.',
    tagline: 'Websites that build trust before the first appointment.',
    features: ['Treatments', 'Doctors', 'Reviews', 'WhatsApp'],
  },
  {
    icon: FiPlusCircle,
    title: 'Medical Clinics',
    description: 'Clear, trustworthy sites that present your specialities and make it simple for patients to reach you.',
    tagline: 'Clear, professional sites patients can rely on.',
    features: ['Specialities', 'Doctors', 'Timings', 'Enquiry Form'],
  },
  {
    icon: FiCoffee,
    title: 'Restaurants & Cafés',
    description: 'Menus, ambience and location made easy to find, so hungry customers choose you first.',
    tagline: 'Menus and ambience that get you chosen first.',
    features: ['Menu', 'Gallery', 'Location', 'Reservations'],
  },
  {
    icon: FiScissors,
    title: 'Salons & Spas',
    description: 'Showcase your services and let clients browse and enquire before they even walk in.',
    tagline: 'Let clients browse and book before they walk in.',
    features: ['Services', 'Pricing', 'Gallery', 'WhatsApp'],
  },
  {
    icon: FiCamera,
    title: 'Photography Studios',
    description: 'A polished portfolio site that does justice to the work you already deliver.',
    tagline: 'A portfolio that does justice to your work.',
    features: ['Portfolio', 'Packages', 'Gallery', 'Enquiry Form'],
  },
  {
    icon: FiHeart,
    title: 'Gyms & Fitness Centers',
    description: 'Show off your space, trainers and plans in a way that turns browsers into members.',
    tagline: 'Turn browsers into members with a strong first look.',
    features: ['Plans', 'Trainers', 'Gallery', 'Schedule'],
  },
  {
    icon: FiShoppingBag,
    title: 'Retail Businesses',
    description: 'Put your products and store details online, where local shoppers are already looking.',
    tagline: 'Put your products where local shoppers are looking.',
    features: ['Catalogue', 'Store Info', 'WhatsApp', 'Offers'],
  },
  {
    icon: FiBriefcase,
    title: 'Professional Services',
    description: 'Build the credibility clients expect to see before they pick up the phone.',
    tagline: 'Build the credibility clients expect before they call.',
    features: ['Services', 'Case Studies', 'Testimonials', 'Contact Form'],
  },
  {
    icon: FiHome,
    title: 'Local Businesses',
    description: "Whatever you run, a clear, modern website makes it easier for customers to find and trust you.",
    tagline: 'A clear, modern site that earns customer trust.',
    features: ['About', 'Services', 'Reviews', 'Contact'],
  },
]

export const TECH_SERVICE_CATEGORIES = ['Websites', 'Branding', 'Digital Design']

export const TECH_SERVICES = [
  {
    icon: FiGlobe,
    title: 'Website Development',
    description:
      'A professional website that gives your business credibility and makes it easy for customers to find and contact you.',
    category: 'Websites',
    featured: true,
  },
  {
    icon: FiRefreshCw,
    title: 'Website Redesign',
    description:
      'Turn an outdated site into a modern one — refreshed design, better performance, and a clearer user experience.',
    category: 'Websites',
  },
  {
    icon: FiLayout,
    title: 'Landing Page Design',
    description:
      'A focused, conversion-ready page for a campaign, launch, or offer that needs its own spotlight.',
    category: 'Websites',
  },
  {
    icon: FiBriefcase,
    title: 'Portfolio Websites',
    description:
      'A clean, personal site that puts your best work front and center for clients and employers.',
    category: 'Websites',
  },
  {
    icon: FiSearch,
    title: 'SEO Optimization',
    description:
      'On-page and technical SEO that helps the right customers actually find your site on Google.',
    category: 'Websites',
  },
  {
    icon: FiTool,
    title: 'Website Care & Maintenance',
    description:
      'Ongoing updates, backups, and fixes so your site stays fast, secure, and reliably online.',
    category: 'Websites',
  },
  {
    icon: FiServer,
    title: 'Domain & Hosting Setup',
    description:
      'Domain registration, DNS, and hosting configured correctly the first time — no guesswork.',
    category: 'Websites',
  },
  {
    icon: FiMapPin,
    title: 'Google Business Profile',
    description:
      'A fully set up, optimized Google Business listing so local customers can find and trust you.',
    category: 'Websites',
  },
  {
    icon: FiMessageCircle,
    title: 'WhatsApp Business Setup',
    description:
      'Your WhatsApp Business profile, catalog, and quick replies set up so enquiries turn into conversations fast.',
    category: 'Websites',
  },
  {
    icon: FiPenTool,
    title: 'Logo Design',
    description:
      'A distinctive identity that communicates your business and stands out in the market.',
    category: 'Branding',
  },
  {
    icon: FiCreditCard,
    title: 'Business Card Design',
    description:
      'A print-ready card that makes a sharp first impression and reinforces your brand.',
    category: 'Branding',
  },
  {
    icon: FiFileText,
    title: 'Resume Design & Makeover',
    description:
      'A professional, ATS-friendly resume that highlights your strengths and opens doors.',
    category: 'Digital Design',
  },
  {
    icon: FiCoffee,
    title: 'Menu Card Design',
    description:
      'An appetizing, easy-to-read menu for cafes, restaurants, and food businesses.',
    category: 'Digital Design',
  },
  {
    icon: FiClipboard,
    title: 'Invoice & Quotation Design',
    description:
      'A branded invoice and quotation template that looks professional and gets you paid faster.',
    category: 'Digital Design',
  },
  {
    icon: FiUserCheck,
    title: 'LinkedIn Profile Makeover',
    description:
      "A sharper LinkedIn presence — photo, headline, and summary that reflect where you're headed.",
    category: 'Digital Design',
  },
]

/* =================================================
   Sales-focused sections — Why Us, What You Get,
   Packages, Process
   ================================================= */

export const TECH_WHY_CHOOSE_US = [
  {
    icon: FiLayout,
    title: 'Modern & Professional',
    description: 'Websites designed to make your business look credible from the first click.',
  },
  {
    icon: FiSmartphone,
    title: 'Mobile First',
    description: 'Optimized for the customers browsing you from their phones — most of them.',
  },
  {
    icon: FiTarget,
    title: 'Built Around Your Business',
    description: 'Every website is tailored to your business instead of a generic template.',
  },
  {
    icon: FiZap,
    title: 'Conversion Focused',
    description: 'Clear calls-to-action designed to turn visitors into enquiries.',
  },
  {
    icon: FiCheckCircle,
    title: 'Fast & Reliable',
    description: 'Optimized for a smooth experience so visitors don\'t bounce before they see what you offer.',
  },
  {
    icon: FiLifeBuoy,
    title: 'Ongoing Support',
    description: 'Assistance after launch whenever your business needs updates.',
  },
]

export const TECH_TRUST_STATEMENTS = [
  'Custom-designed websites',
  'Mobile-first experiences',
  'Business-focused design',
  'Direct client communication',
  'Post-launch support',
]

export const TECH_WHAT_YOU_GET = [
  {
    title: 'Responsive design',
    description: 'Your site resizes and rearranges itself for phones, tablets, and desktops — no pinching or zooming to read it.',
  },
  {
    title: 'Mobile optimization',
    description: 'Tap targets, load speed, and layout tuned for the phone screens most of your visitors will actually use.',
  },
  {
    title: 'WhatsApp integration',
    description: 'A tap-to-chat button that opens a conversation with you directly — no typing a number to save first.',
  },
  {
    title: 'Contact forms',
    description: 'A simple form so visitors can reach you without leaving the page or opening their email app.',
  },
  {
    title: 'Google Maps integration',
    description: 'An embedded map showing exactly where you are, so customers can get directions in one tap.',
  },
  {
    title: 'Social media integration',
    description: 'Links to your Instagram, Facebook, and other profiles, so visitors can follow you where they already spend time.',
  },
  {
    title: 'Service pages',
    description: 'A dedicated page for each service you offer, so customers find details on exactly what they need.',
  },
  {
    title: 'Gallery',
    description: 'A visual showcase of your work, products, or space that lets people see the quality before they contact you.',
  },
  {
    title: 'FAQ section',
    description: 'Answers to the questions you get asked most, so visitors get clarity without messaging you first.',
  },
  {
    title: 'SEO-friendly structure',
    description: 'Pages built the way Google expects, so your business shows up when people search for what you do.',
  },
  {
    title: 'Performance optimization',
    description: 'A site that loads fast on any connection — slow pages lose visitors before they see anything.',
  },
  {
    title: 'Domain & hosting guidance',
    description: 'Help picking and setting up where your site lives online, so you\'re not stuck figuring it out alone.',
  },
  {
    title: 'Post-launch support',
    description: 'Assistance after your site goes live, whenever something needs updating or fixing.',
  },
]

export const TECH_PACKAGES = [
  {
    name: 'Starter',
    displayName: 'Professional Presence',
    price: '₹25,000',
    priceUSD: '~$300',
    tagline: 'For small businesses that need a polished and credible online presence.',
    highlight: false,
    categories: [
      {
        title: 'Website',
        items: [
          'Up to 4–5 pages',
          'Custom responsive design',
          'Mobile, tablet & desktop optimization',
          'Professional homepage',
          'WhatsApp integration',
        ],
      },
      {
        title: 'Business Setup',
        items: ['Google Business Profile setup', 'Social media links', 'Click-to-chat integration'],
      },
      {
        title: 'SEO',
        items: ['Basic on-page SEO', 'Meta titles & descriptions', 'Image optimization'],
      },
    ],
  },
  {
    name: 'Professional',
    displayName: 'Business Growth Website',
    price: '₹50,000',
    priceUSD: '~$600',
    tagline: 'For businesses that want a stronger digital presence and a website designed to generate more enquiries.',
    highlight: true,
    extraFrom: 'Starter',
    categories: [
      {
        title: 'Website',
        items: [
          'Up to 8–10 pages',
          'Custom UI/UX design',
          'Brand-aligned website design',
          'Dedicated service pages',
          'Gallery / portfolio section',
          'FAQ section',
          'Testimonials section',
          'Contact forms',
          'WhatsApp integration',          
        ],
      },
      {
        title: 'SEO',
        items: [
          'Advanced on-page SEO',
          'Keyword-focused page structure',          
          'Image optimization',
          'SEO-friendly URLs',          
        ],
      },
      {
        title: 'Conversion Features',
        items: [          
          'Enquiry buttons throughout the website',          
        ],
      },
    ],
  },
  {
    name: 'Premium',
    displayName: 'Custom Digital Experience',
    price: '₹75,000',
    priceUSD: '~$900',
    tagline: 'For established businesses and brands that need a highly customized website with advanced functionality.',
    highlight: false,
    extraFrom: 'Professional',
    categories: [
      {
        title: 'Advanced Design',
        items: [
          'Up to 15 pages',
          'Customized UI/UX design',
          'Premium visual design',
          'Advanced animations & interactions',
          'Brand-focused visual system',
          'Custom sections and layouts',
          'WhatsApp integration',
          'Social media integration',
          'Google Maps integration',
        ],
      },
      {
        title: 'Advanced Functionality',
        note: 'Selected features based on business requirements:',
        items: [
          'Product / service catalogue',
          'Advanced contact & enquiry forms',
          'Pricing & Packages display',         
        ],
      },
      {
        title: 'SEO & Performance',
        items: [
          'Advanced on-page SEO',          
          'Sitemap & indexing setup',          
          'Meta titles & descriptions',
          'Image optimization',          
        ],
      },
      {
        title: 'Launch & Support',
        items: [
          'Domain & hosting setup for 1 year',
          'SSL certificate setup',
          'Website deployment',
          'Basic training / documentation',
          '30 days post-launch support',
        ],
      },
    ],
  },
]

export const TECH_PACKAGES_FOOTNOTE =
  'Complex functionality, paid third-party services, and additional development are quoted separately where applicable.'

export const TECH_PROCESS_STEPS = [
  {
    icon: FiEye,
    step: '01',
    title: 'Discovery',
    description: 'We understand your business, customers and goals.',
  },
  {
    icon: FiEdit3,
    step: '02',
    title: 'Design',
    description: 'We create a modern design tailored to your brand.',
  },
  {
    icon: FiCode,
    step: '03',
    title: 'Development',
    description: 'We build a responsive, fast and functional website.',
  },
  {
    icon: FiCheckCircle,
    step: '04',
    title: 'Review',
    description: 'You review the website and request changes.',
  },
  {
    icon: FiSend,
    step: '05',
    title: 'Launch',
    description: 'Your website goes live and is ready for customers.',
  },
]

export const TECH_FAQ = [
  {
    category: 'Websites',
    question: 'How long does it take to build my website?',
    answer: 'It depends on your requirements and how quickly you can share content like text and images. We\'ll give you a clear timeline during our first conversation, before any work begins.',
  },
  {
    category: 'Websites',
    question: 'Do I own my website and domain?',
    answer: 'Yes. Once the project is complete, the domain and website are yours — you\'re not locked into us to keep using them.',
  },
  {
    category: 'Websites',
    question: 'Can I request changes during the design process?',
    answer: 'Yes — that\'s exactly what the Review step in our process is for. You review the site and request changes before it goes live.',
  },
  {
    category: 'Websites',
    question: 'I don\'t have content or photos ready — can you still help?',
    answer: 'Yes. We can guide you on what\'s needed, or connect you with McreatiK Studios for professional product and team photography.',
  },
  {
    category: 'Websites',
    question: 'What happens after my website goes live?',
    answer: 'We offer Website Care & Maintenance plans for ongoing updates, backups, and small changes, so your site keeps working for you after launch.',
  },
  {
    category: 'Websites',
    question: 'How much will my website cost?',
    answer: 'Pricing depends on scope — request a quote on WhatsApp and we\'ll give you a clear number before any work begins.',
  },
  {
    category: 'Websites',
    question: 'How do I get started?',
    answer: 'Message us on WhatsApp with a bit about your business, and we\'ll set up a free consultation to understand what you need.',
  },
  {
    category: 'Branding',
    question: 'What\'s included in a logo design package?',
    answer: 'You\'ll get multiple initial concepts, a round of revisions on the direction you pick, and final files in the formats you need for both web and print.',
  },
  {
    category: 'Branding',
    question: 'Can you redesign my existing logo instead of starting from scratch?',
    answer: 'Yes — we can refresh or modernize an existing logo while keeping it recognizable, or design a completely new one. Your call.',
  },
  {
    category: 'Branding',
    question: 'Will my business card design match my logo?',
    answer: 'Yes — business card designs are built around your existing brand colors and logo so everything looks consistent.',
  },
  {
    category: 'Branding',
    question: 'What file formats will I receive?',
    answer: 'Print-ready files (PDF) plus web-friendly formats (PNG, and vector where applicable), so you\'re covered for both digital use and printing.',
  },
  {
    category: 'Branding',
    question: 'How much does branding work cost?',
    answer: 'Pricing depends on scope — request a quote on WhatsApp and we\'ll give you a clear number before any work begins.',
  },
  {
    category: 'Digital Design',
    question: 'What\'s the difference between a resume design and a resume makeover?',
    answer: 'A makeover reworks the content and layout of your existing resume; a design builds one from scratch using your career details.',
  },
  {
    category: 'Digital Design',
    question: 'Can invoices and quotations be designed to match my brand?',
    answer: 'Yes — invoice and quotation templates are designed using your logo and brand colors, so every document you send looks professional.',
  },
  {
    category: 'Digital Design',
    question: 'What does the LinkedIn Profile Makeover actually cover?',
    answer: 'Your profile photo treatment, headline, and summary — the parts of your profile people actually see first.',
  },
  {
    category: 'Digital Design',
    question: 'What file formats do I get for these designs?',
    answer: 'Print-ready PDFs plus editable source files where applicable, so you can make small updates yourself later if needed.',
  },
  {
    category: 'Digital Design',
    question: 'How much do these services cost?',
    answer: 'Pricing depends on scope — request a quote on WhatsApp and we\'ll give you a clear number before any work begins.',
  },
]

/* Shared "how did you hear about us" options — every contact form asks
   this the same way so results are comparable across departments. */
export const LEAD_SOURCE_OPTIONS = [
  'Google Search',
  'Instagram',
  'Facebook',
  'LinkedIn',
  'Fiverr / Upwork',
  'Referral',
  'WhatsApp',
  'Other',
]

/* Verifiable proof only — every number here is something a visitor can
   check on /tech/demos. Keep in sync with DEMO_CONCEPTS / DEMO_INDUSTRIES
   (src/data/demoConcepts.js); a test asserts they match. */
export const TECH_STATS = [
  { value: '37', label: 'Live website concepts' },
  { value: '11', label: 'Industries covered' },
  { value: 'Global', label: 'Clients served remotely' },
]

export const TECH_SERVICE_OPTIONS = [
  'Website Development',
  'Logo Design',
  'Business Card Design',
  'Website Redesign',
  'Resume Design & Makeover',
  'Landing Page Design',
  'SEO Optimization',
  'Website Care & Maintenance',
  'Domain & Hosting Setup',
  'Google Business Profile',
  'WhatsApp Business Setup',
  'Portfolio Websites',
  'Invoice & Quotation Design',
  'Menu Card Design',
  'LinkedIn Profile Makeover',
  'Other',
]

/* =================================================
   MCREATIK STUDIOS (photography)
   PLACEHOLDER CONTENT — swap in real services,
   gallery images, and copy before launch.
   ================================================= */

export const STUDIOS_NAV_LINKS = [
  { label: 'Home', href: '/studios' },
  { label: 'About', href: '/studios#about' },
  { label: 'Gallery', href: '/studios/gallery' },
  { label: 'Albums', href: '/albums' },
  { label: 'Instant Memories', href: '/studios/instant-memories' },
  { label: 'Services', href: '/studios#offerings' },
  { label: 'Process', href: '/studios/experience' },
  { label: 'Testimonials', href: '/studios/experience#testimonials' },
  { label: 'Blog', href: '/studios/blog' },
  { label: 'Contact', href: '/studios#book' },
]

/* Grouped version of STUDIOS_NAV_LINKS for the Studios navbar only (the
   footer and the Home navbar keep the flat list). Items with `type: 'page'`
   mark their group active when that page is open. */
export const STUDIOS_NAV_GROUPS = [
  { label: 'Home', href: '/studios' },
  {
    label: 'Portfolio',
    href: '/studios/gallery',
    items: [
      { label: 'Gallery', href: '/studios/gallery', type: 'page', icon: FiImage, description: 'Our latest shoots, sorted by occasion' },
      { label: 'Albums', href: '/albums', type: 'page', icon: FiBook, description: 'Our album designs, page by page' },
    ],
  },
  {
    label: 'Services',
    href: '/studios#offerings',
    items: [
      { label: 'Services', href: '/studios#offerings', type: 'anchor', icon: FiAperture, description: 'Weddings, kids, events and more' },
      { label: 'Process', href: '/studios/experience', type: 'page', icon: FiGitMerge, description: 'How your shoot works, start to finish' },
      { label: 'Testimonials', href: '/studios/experience#testimonials', type: 'anchor', icon: FiMessageSquare, description: 'What our clients say about us' },
    ],
  },
  { label: 'Instant Memories', href: '/studios/instant-memories' },
  { label: 'Blog', href: '/studios/blog' },
  {
    label: 'About',
    href: '/studios#about',
    items: [
      { label: 'About Us', href: '/studios#about', type: 'anchor', icon: FiUsers, description: 'The people behind the camera' },
      { label: 'Contact', href: '/studios#book', type: 'anchor', icon: FiSend, description: 'Book a session or ask a question' },
    ],
  },
]

/* What clients can expect after they reach out — a standard shoot
   workflow; confirm/edit the steps if the real process differs. */
export const STUDIOS_EXPERIENCE_STEPS = [
  {
    icon: FiMessageCircle,
    step: '01',
    title: 'Enquiry',
    description: 'Tell us the shoot type, date, and what you have in mind — we reply within 24 hours.',
  },
  {
    icon: FiCalendar,
    step: '02',
    title: 'Consultation & Planning',
    description: 'A quick call to lock the date, location, and shot list so everyone knows what to expect on the day.',
  },
  {
    icon: FiCamera,
    step: '03',
    title: 'The Shoot',
    description: 'We show up on time and shoot at a relaxed pace, so the moments stay natural instead of staged.',
  },
  {
    icon: FiEdit3,
    step: '04',
    title: 'Editing & Selection',
    description: 'Every photo is reviewed, culled, and edited for color, light, and detail before it reaches you.',
  },
  {
    icon: FiPackage,
    step: '05',
    title: 'Delivery',
    description: 'Final photos (and album, if included) delivered digitally, ready to share or print.',
  },
]

/* Real client testimonials, added as they come in - see StudiosExperience's
   Testimonials section, which renders exactly this list (no placeholder
   padding to a fixed count). */
export const STUDIOS_TESTIMONIALS = [
  // Real client feedback. Openings lightly varied so the strip doesn't read
  // repetitively; each keeps only what the client actually said.
  {
    quote:
      "The photos from our son's 2nd birthday shoot turned out absolutely amazing — we were really happy with the quality and creativity. The pricing was very reasonable and completely worth it. Thank you for capturing such beautiful memories for us! \u{1F4F8}",
    name: 'Vignesh',
    shootType: 'Birthday Photoshoot',
  },
  {
    quote:
      'They captured our pre-wedding photos exactly the way we wanted and were always open to our ideas — and gave us so many creative ideas of their own. Truly amazing photographers. Highly recommended!',
    name: 'Thamim & Swetha',
    shootType: 'Pre-Wedding Shoot',
  },
  {
    quote:
      'The team made everyone feel comfortable throughout our family’s puberty ceremony — so friendly from start to finish. Thank you, McreatiK Studios, for beautifully capturing these precious memories.',
    name: 'Pooja',
    shootType: 'Puberty Ceremony',
  },
  {
    quote:
      'Those candid moments are our favourite! My sister’s post-wedding shoot felt very comfortable with such a friendly team, and we loved the photos. Thank you for capturing these beautiful memories!',
    name: 'Yoga',
    shootType: 'Post-Wedding Shoot',
  },
  {
    quote:
      'Beautiful and natural — that’s exactly how our baby shower photos turned out. The team was so friendly and captured our special moments perfectly. We loved our memories!',
    name: 'Karthi & Soundarya',
    shootType: 'Baby Shower',
  },
]

/* Pricing varies by shoot — these are the factors that shape a quote,
   not fixed tiers. Swap in real fixed packages once pricing is final. */
export const STUDIOS_PRICING_FACTORS = [
  {
    icon: FiCamera,
    title: 'Session Type',
    description: 'A portrait session and a full wedding day naturally carry different pricing.',
  },
  {
    icon: FiCalendar,
    title: 'Duration & Locations',
    description: 'Hours on-site and the number of locations covered both factor into the quote.',
  },
  {
    icon: FiPackage,
    title: 'Deliverables',
    description: 'Edited digital photos, a printed album, or same-day highlights — pick what the shoot needs.',
  },
]

export const STUDIOS_SERVICES = [
  {
    icon: FiCamera,
    title: 'Portrait Sessions',
    description: 'Studio or outdoor portraits — solo, couple, or family — with natural posing and a relaxed pace.',
    image: portraitSessionsPhoto,
  },
  {
    icon: FiHeart,
    title: 'Wedding Photography',
    description: 'Full-day wedding coverage that captures both the rituals and the moments happening in between.',
    image: weddingPhotographyPhoto,
  },
  {
    icon: FiCalendar,
    title: 'Pre and Post Wedding',
    description: 'A dedicated shoot before or after the wedding, at a location that reflects the two of you.',
    image: prePostWeddingPhoto,
  },
  {
    icon: FiSun,
    title: 'Baby & Kids Outdoor Shoots',
    description: 'Playful, unposed outdoor sessions that capture how your little one actually moves and smiles.',
    image: babyKidsOutdoorShootsPhoto,
  },
  {
    icon: FiAperture,
    title: 'Model Outdoor Shoots',
    description: 'Portfolio-ready outdoor shoots with varied looks and locations, edited for a polished final set.',
    image: modelOutdoorShootsPhoto,
  },
  {
    icon: FiGift,
    title: 'Maternity and Baby Shower',
    description: 'Gentle, celebratory photography for this stage — indoors or outdoors, however you feel most you.',
    image: 'https://images.unsplash.com/photo-1544784179-ae1535e9f013?auto=format&fit=crop&w=800&q=80',
  },
  {
    icon: FiStar,
    title: 'Birthday Parties',
    description: 'Candid and posed coverage of the celebration, from decor and cake to the moments with guests.',
    image: birthdayPartiesPhoto,
  },
  {
    icon: FiUsers,
    title: 'All Traditional Events',
    description: 'Coverage for cultural and traditional functions, attentive to the rituals that matter most to your family.',
    image: allTraditionalEventsPhoto,
  },
  {
    icon: FiCircle,
    title: 'Ring Ceremony',
    description: 'Coverage of the engagement — the ring exchange, family moments, and the celebration around it.',
    image: ringCeremonyPhoto,
  },
  {
    icon: FiHome,
    title: 'House Warming',
    description: 'Photography for the ceremony and celebration as you settle into a new home.',
    image: houseWarmingPhoto,
  },
  {
    icon: FiBook,
    title: 'Photo Album Design',
    description: 'Your favorite shots laid out into a printed album, designed spread by spread to tell the story in order.',
    image: photoAlbumDesignPhoto,
  },
]


export const STUDIOS_SERVICE_OPTIONS = [
  'Portrait Session',
  'Wedding Photography',
  'Pre and Post Wedding',
  'Baby & Kids Outdoor Shoots',
  'Model Outdoor Shoots',
  'Maternity and Baby Shower',
  'Birthday Parties',
  'Ring Ceremony',
  'House Warming',
  'Photo Album Design',
  'Other',
]

/* No real posts yet — these are the topics the blog will cover once
   it launches, shown as an honest "coming soon" preview rather than
   fabricated placeholder articles. */
export const STUDIOS_BLOG_TOPICS = [
  'Photography Tips',
  'Behind the Scenes',
  'Real Weddings',
  'Location Guides',
]

export const TECH_BLOG_TOPICS = [
  'Web Design Tips',
  'SEO Basics',
  'Client Case Studies',
  'Tech Trends',
]

/* =================================================
   SHARED
   ================================================= */

// McreatiK Studios' own Instagram (the shared SOCIAL_LINKS entry is the Tech brand's).
export const STUDIOS_INSTAGRAM_URL = 'https://www.instagram.com/mcreatik.studios/'

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com/mcreatik', icon: 'instagram' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/mcreatik', icon: 'linkedin' },
  { label: 'Facebook', href: '#', icon: 'facebook' },
  { label: 'Twitter', href: '#', icon: 'twitter' },
  { label: 'YouTube', href: '#', icon: 'youtube' },
]

/* =================================================
   MCREATIK — HOME (umbrella-brand homepage)
   ================================================= */

export const HOME_NAV_LINKS = [
  { label: 'Home', href: '#home', type: 'anchor' },
  { label: 'Tech', href: '/tech', type: 'route' },
  { label: 'Studios', href: '/studios', type: 'route' },
  { label: 'Albums', href: '/albums', type: 'route' },
  { label: 'Instant Memories', href: '/instant-memories', type: 'route' },
  { label: 'Digital Store', href: '/store', type: 'route' },
  { label: 'About', href: '#about', type: 'anchor' },
  { label: 'Contact', href: '#contact', type: 'anchor' },
]

export const HOME_EXPLORE_AREAS = [
  {
    key: 'tech',
    icon: FiGlobe,
    kicker: 'Build Your Online Presence',
    name: 'McreatiK Tech',
    tagline: 'Digital solutions for businesses and professionals.',
    longDescription: 'Websites, branding and digital solutions designed to build your online presence and grow your business.',
    bullets: ['Websites', 'Branding', 'Digital services'],
    cta: 'Explore Tech',
    href: '/tech',
    accent: '#5B5FEF',
  },
  {
    key: 'studios',
    icon: FiCamera,
    kicker: 'Capture What Matters',
    name: 'McreatiK Studios',
    tagline: 'Weddings, portraits and events, photographed in Chennai.',
    longDescription: 'Photography and creative services that tell your story and create lasting impact.',
    bullets: ['Photography', 'Portraits', 'Event coverage'],
    cta: 'Explore Studios',
    href: '/studios',
    accent: '#C9971F',
  },
  {
    key: 'albums',
    icon: FiBook,
    kicker: 'You Capture, We Design',
    name: 'McreatiK Albums',
    tagline: 'Album design for photography studios.',
    longDescription: 'Print-ready wedding and event albums, designed sheet by sheet at your lab’s size.',
    bullets: ['Wedding albums', 'Creative sheets', 'For studios'],
    cta: 'Explore Albums',
    href: '/albums',
    accent: '#E08DB4',
  },
  {
    key: 'instant-memories',
    icon: FiZap,
    kicker: 'Live Event Galleries',
    name: 'Instant Memories',
    tagline: 'Live photo galleries for photography studios.',
    longDescription: 'Every photo on every guest’s phone seconds after the shutter, with album selection and full-quality delivery in one place.',
    bullets: ['Live galleries', 'Album selection', 'For studios'],
    cta: 'Explore Instant Memories',
    href: '/instant-memories',
    accent: '#E5372B',
  },
  {
    key: 'store',
    icon: FiPackage,
    kicker: 'Download And Use Today',
    name: 'McreatiK Digital Store',
    tagline: 'Printable party games, planners and templates, ready to download.',
    longDescription: 'Printables and templates you can buy, download and use straight away, in rupees or dollars.',
    bullets: ['Printables', 'Planners', 'Templates'],
    cta: 'Shop printables',
    href: '/store',
    accent: '#D8AE55',
  },
]





export const HOME_HOW_IT_WORKS = [
  {
    icon: FiMessageSquare,
    step: '01',
    title: 'Tell us what you need',
    description: 'Reach out on WhatsApp with what you have in mind.',
  },
  {
    icon: FiCompass,
    step: '02',
    title: 'We understand and plan',
    description: "We ask the right questions and map out what needs to happen.",
  },
  {
    icon: FiFeather,
    step: '03',
    title: 'We create',
    description: 'A website, a shoot or an album: whatever the work calls for.',
  },
  {
    icon: FiSend,
    step: '04',
    title: 'You launch or use it',
    description: 'Your website goes live, or your photos and files are delivered.',
  },
]
