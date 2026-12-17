// Site copy and lists in one place, so text edits never touch layout code.
import type { ImageMetadata } from 'astro';
import aiPlatformCover from '../assets/cases/ai-platform-cover.png';
import providerPlatformCover from '../assets/cases/provider-platform-cover.png';
import realEstateReferralCover from '../assets/cases/real-estate-referral-cover.png';
import hrPlatformCover from '../assets/cases/hr-platform-cover.png';
// Card visuals for the home and Work pages (Figma: Section 1, 728 × 460 at 4x)
import ruslanPhoto from '../assets/people/ruslan.jpg';
import karinaPhoto from '../assets/people/karina.jpg';
import dianaPhoto from '../assets/people/diana.jpg';
import ihlasPhoto from '../assets/people/ihlas.jpg';
import ruslanOriginal from '../assets/reviews/ruslan-original.png';
import dianaOriginal from '../assets/reviews/diana-original.png';
import ihlasOriginal from '../assets/reviews/ihlas-original.png';
import ladaOriginal from '../assets/reviews/lada-original.png';
import aiPlatformCard from '../assets/cases/cards/ai.png';
import providerPlatformCard from '../assets/cases/cards/beauty.png';
import realEstateReferralCard from '../assets/cases/cards/realestate.png';
import hrPlatformCard from '../assets/cases/cards/hr.png';
// Earlier work covers, exported from the Behance presentations in Figma
import aiDashboardCover from '../assets/cases/earlier/aidash.jpg';
import healthTrackerCover from '../assets/cases/earlier/health.jpg';
import pintaCover from '../assets/cases/earlier/pinta.jpg';
import studPointCover from '../assets/cases/earlier/studpoint.jpg';
import hotmindCover from '../assets/cases/earlier/hotmind.jpg';
import geekmazeCover from '../assets/cases/earlier/geekmaze.jpg';
// Dribbble shots for the gallery at the bottom of the Work page (1200 × 900)
import shotOpenGameCases from '../assets/dribbble/open-game-cases.jpg';
import shotPetSocialNetwork from '../assets/dribbble/pet-social-network.jpg';
import shotTaskManagerDashboard from '../assets/dribbble/task-manager-dashboard.jpg';
import shotBankApp from '../assets/dribbble/bank-app.jpg';
import shotUpjobby from '../assets/dribbble/upjobby.jpg';
import shotDiaryApp from '../assets/dribbble/diary-app.jpg';
import shotSecludedIsland from '../assets/dribbble/secluded-island.jpg';
import shotBitcoin from '../assets/dribbble/bitcoin.jpg';
import shotAdidasSneakers from '../assets/dribbble/adidas-sneakers.jpg';

// Base path of the site ('/Portfolio'), so links to its own pages work wherever they are used.
const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const person = {
  name: 'Taisiia Silkina',
  first: 'Taisiia',
  role: 'Product designer for B2B SaaS & AI',
  email: 'niklistais@gmail.com',
  location: 'Dnipro, Ukraine',
  links: {
    linkedin: 'https://www.linkedin.com/in/taisia-silkina',
    behance: 'https://www.behance.net/taisiasilkina',
    dribbble: 'https://dribbble.com/NiklisTais',
    portfolio: 'https://taisniklis.github.io/Portfolio/',
    // The CV is a page of this site; its PDF is rendered from that page on deploy (scripts/cv-pdf.mjs).
    cv: `${base}/cv/`,
    cvPdf: `${base}/cv/Taisiia-Silkina-CV.pdf`,
    skills: 'https://github.com/TaisNiklis/portfolio/tree/main/.claude/skills/case-study-writer',
  },
};

// Intro video in the second hero card. Drop the file into /public (e.g. public/intro.mp4) and set the name here.
// Empty = the card shows the portrait instead.
export const introVideo = '';

// Tags for the filter on the Work page, in the order the chips show. Each case lists its own in `filters`;
// a chip shows only if at least one case (selected or earlier) has its tag.
export const workFilters = ['AI', 'B2B SaaS', 'Mobile', 'Web', 'Dashboards', 'UX audit', 'E-commerce', 'HR tech', 'Real estate', 'Health & beauty'] as const;
export type WorkFilter = (typeof workFilters)[number];

// Selected work. `slug` = a case page on this site; `href` = the case published elsewhere (Behance).
// Cards show title, summary, tags and `card` (the card visual); `cover` is the wide image on the case page.
export const work = [
  {
    slug: 'connected-campaign-lifecycle-ai-platform',
    title: 'AI-powered B2B advertising platform',
    summary: 'Users saw separate tools, not a product. I rebuilt the platform around one Project, a guided campaign flow and an AI assistant inside the work.',
    tags: ['Product design lead', 'AI', 'AdTech', 'Web'],
    filters: ['AI', 'B2B SaaS', 'Dashboards', 'Web'],
    // Cover from Figma (Case · AI ad platform); cards without one show an interface fragment
    cover: aiPlatformCover,
    card: aiPlatformCard,
    facts: ['Product design lead', 'AI · AdTech', 'Web', '2026'],
    highlights: [
      'Audit and 9 interviews: 5 users, then 4 department leads',
      'New IA around one Project, with Projects and Tools as two modes',
      'Status model for 12 statuses and 8 roles',
      'Shipped to developers in batches; the client kept working with us',
    ],
    text: 'An AI ad platform covered the campaign cycle, but users saw separate tools. Reports were split, and the AI assistant was unnoticed. As product design lead, I audited users and rebuilt the product around one Project, a guided flow, and an AI assistant. We shipped in batches before a presentation, and the client continued with us.',
    metrics: [
      { value: '2× faster', label: 'of the estimated time for the full design scope' },
      { value: '12 × 8', label: 'statuses × roles in one status model' },
    ],
    visual: 'entity',
  },
  {
    slug: 'one-platform-freelancers-salons-clinics',
    title: 'One B2B platform from freelancer to clinic',
    summary: 'An inconsistent B2B platform for freelancers, salons and clinics. We audited it, and I redesigned it into one clear system that fits each business type.',
    tags: ['Product designer', 'B2B SaaS', 'Beauty & healthcare', 'Web'],
    filters: ['B2B SaaS', 'Health & beauty', 'Web'],
    cover: providerPlatformCover,
    card: providerPlatformCard,
    facts: ['Product designer', 'B2B SaaS · Beauty & healthcare', 'Web', '2026'],
    highlights: [
      'UX audit of the provider web platform',
      'Redesign of services, specialists, branches and profiles',
      'One consistent visual system across the platform',
    ],
    text: 'A booking platform connects customers with beauty and healthcare providers. Its web platform lets freelancers, salons and clinics manage services, specialists, branches and profiles. We audited it, and I redesigned it around one design system and an interface split by business type.',
    metrics: [
      { value: '53', label: 'audit findings, ranked by priority' },
      { value: '6 flows', label: 'designed in 1 month' },
    ],
    visual: 'tokens',
  },
  {
    slug: 'three-roles-one-property-lead',
    title: 'Real Estate Referral Platform',
    summary: 'One property lead passes through tipsters, managers and brokers. I defined the roles, statuses and verification, then designed the app for mobile, tablet and web.',
    tags: ['Product designer', 'Real estate', 'Referrals', 'Mobile & web'],
    filters: ['Real estate', 'Mobile', 'Web'],
    cover: realEstateReferralCover,
    card: realEstateReferralCard,
    facts: ['Product designer', 'Real estate · Referrals', 'Mobile & web', '2026'],
    highlights: [
      'Role matrix and status model for three roles',
      'Three-step verification with an outcome for every no',
      'Found the missing rule for how a lead reaches a broker',
      'Wireframes for every flow, UI for mobile, tablet and web',
    ],
    text: 'Tipsters send property leads to brokers and earn a reward when a property sells. One lead passes through three roles that need different information. In about two months I defined the roles, statuses and verification, wireframed every flow and designed the app for mobile, tablet and web. It launched and passed 1,000+ downloads on Google Play.',
    metrics: [
      { value: '1,000+', label: 'downloads on Google Play after launch' },
      { value: '≈2 months', label: 'from product logic to the final UI' },
    ],
    visual: 'roles',
  },
  {
    slug: 'structured-hr-platform-distributed-teams',
    title: 'Complex HR Management Platform',
    summary: 'An HR platform for remote teams had a partly working prototype. As acting design lead, I turned it into one product for timesheets, payments and documents. The client accepted it with no revisions.',
    tags: ['Product designer', 'HR tech', 'Web'],
    filters: ['B2B SaaS', 'HR tech', 'Web'],
    cover: hrPlatformCover,
    card: hrPlatformCard,
    facts: ['Product designer', 'HR · Talent operations', 'Web', '2026'],
    highlights: [
      'Audit of a partly working prototype and its documentation',
      'One role model for Talent, Manager and Business',
      'Workspaces, bulk approval and payments confirmed by the business',
      'A design system with 272 component variants',
    ],
    text: 'A recruiting company was building an HR platform for remote teams, but its prototype, documentation and business rules disagreed. I audited the product, defined who does what across three roles and many businesses, designed timesheets, payments and documents, and built a design system. The client accepted the final work without a single revision.',
    metrics: [
      { value: '0', label: 'revisions requested on the final design' },
      { value: '4', label: 'of my proposals adopted for development' },
    ],
    visual: 'roles',
  },
] as const;


// Earlier work: older cases published on Behance, shown under Selected work on the Work page.
// `image` is a 16:9 cover in src/assets/cases/earlier/; `href` opens the case on Behance.
export const earlierWork: {
  title: string;
  summary: string;
  year: string;
  filters: WorkFilter[];
  image: ImageMetadata;
  href: string;
}[] = [
  {
    title: 'AI Impact Dashboard',
    summary: 'A one-day design challenge: a dashboard that shows how AI changes sales, costs and customer satisfaction. From research to UI in 15 hours.',
    year: '2025',
    filters: ['AI', 'Dashboards', 'Web'],
    image: aiDashboardCover,
    href: 'https://www.behance.net/gallery/231692699/AI-Impact-Dashboard-UXUI-Design-Challenge',
  },
  {
    title: 'Health Tracker Mobile App',
    summary: 'An iOS and Android app that tracks sleep, mood, activity and food, with an AI assistant for daily tips and reminders.',
    year: '2025',
    filters: ['AI', 'Mobile', 'Health & beauty'],
    image: healthTrackerCover,
    href: 'https://www.behance.net/gallery/232702419/Health-Tracker-Mobile-App',
  },
  {
    title: 'Pinta Webware website redesign',
    summary: 'A new website for an IT company: competitor research, a clear structure for services and industries, a UI kit, 3D animations and responsive layouts.',
    year: '2024',
    filters: ['Web'],
    image: pintaCover,
    href: 'https://www.behance.net/gallery/220843873/Redesign-Pinta-Webware-website',
  },
  {
    title: 'Stud Point UX audit',
    summary: 'I led a team UX audit of a platform for students: interviews, usability tests and a new navigation for jobs, events and articles.',
    year: '2024',
    filters: ['UX audit', 'Web'],
    image: studPointCover,
    href: 'https://www.behance.net/gallery/220033235/Recommendations-for-Improving-UXStud-Point',
  },
  {
    title: 'Hotmind',
    summary: 'B2B SaaS for project execution and financial tracking: three roles with their own dashboards, and a desktop time tracker linked to the web platform.',
    year: '2023–24',
    filters: ['B2B SaaS', 'Dashboards', 'Web'],
    image: hotmindCover,
    href: 'https://www.behance.net/gallery/242173471/B2B-SaaS-for-Project-Execution-Financial-Tracking',
  },
  {
    title: 'Geekmaze online store',
    summary: 'An online store for a small chain of geek shops that sold through Instagram: information architecture, a refreshed brand, a UI kit and gift sets.',
    year: '2022',
    filters: ['E-commerce', 'Web'],
    image: geekmazeCover,
    href: 'https://www.behance.net/gallery/191807097/GeekMaze-UIUX',
  },
];

// Dribbble gallery: an endless row of shots at the bottom of the Work page, newest first.
const dribbbleShot = (path: string) => `https://dribbble.com/shots/${path}`;
export const dribbbleShots = [
  { title: 'Open game cases', image: shotOpenGameCases, href: dribbbleShot('26822842-Open-game-cases') },
  { title: 'Social network for pets and their owners', image: shotPetSocialNetwork, href: dribbbleShot('23762394-Social-networks-for-pets-and-their-owners') },
  { title: 'Task manager dashboard', image: shotTaskManagerDashboard, href: dribbbleShot('23735717--Task-manager-dashboar') },
  { title: 'Bank mobile app', image: shotBankApp, href: dribbbleShot('23279868-Bank-mobile-app') },
  { title: 'Upjobby', image: shotUpjobby, href: dribbbleShot('22701216-Upjobby') },
  { title: 'Diary app', image: shotDiaryApp, href: dribbbleShot('17197216-Diary-app') },
  { title: 'Secluded island', image: shotSecludedIsland, href: dribbbleShot('17086627-Secluded-island') },
  { title: 'Bitcoin', image: shotBitcoin, href: dribbbleShot('17086516-Bitcoin') },
  { title: 'Adidas sneakers', image: shotAdidasSneakers, href: dribbbleShot('17042200-Adidas-sneakers') },
] as const;

// Playground board. x / y are px on the 1440 × 1203 Figma section (Home — Desktop, Section · Playground),
// r is the tilt in degrees. `href` opens the project; `skills` opens the skills pop-up instead.
export const playground = [
  { title: 'Anime quiz', image: 'anime-quiz', text: 'My own mobile quiz app. 1,000+ downloads, no paid ads.', tone: 'blue', x: 34, y: 161, r: -3, href: 'https://apps.apple.com/ua/app/anime-quiz-guess-opening/id6477489641', cta: 'App Store' },
  { title: 'Zoozilance, an app for pet owners', image: 'pet-owners', text: 'An app for people who look after pets.', tone: 'none', x: 530, y: 91, r: 2.5, href: 'https://apps.apple.com/ua/app/zoozilance-all-about-your-pet/id6762310755', cta: 'App Store' },
  { title: 'Alias', image: 'alias', text: 'A word-guessing party game, designed for one phone passed around.', tone: 'none', x: 1027, y: 184, r: 2, href: 'https://apps.apple.com/ua/app/alias-party-movies-more/id6520385846', cta: 'App Store' },
  { title: 'Claude skills', image: 'claude-skills', text: 'The skills behind my design pipeline, open on GitHub.', tone: 'none', x: 34, y: 555, r: -2.5, skills: true, cta: 'See the skills' },
  { title: 'Drawings', image: 'drawings', text: 'Sketches and illustrations, mostly by hand.', tone: 'none', x: 527, y: 698, r: -1.5, href: 'https://www.instagram.com/niklis.art', cta: 'Instagram' },
  { title: 'SAM, a recovery app', image: 'recovery', text: 'Getting mobility back after surgery and injuries, one exercise at a time.', tone: 'none', x: 1009, y: 581, r: 1.5, href: 'https://www.figma.com/design/uAls9e7295HRdz5HinqNH3/SAM-app--Copy-?node-id=249-4775', cta: 'Figma' },
] as const;

// Claude skills I wrote, shown in the Playground pop-up. Each lives in its own folder on GitHub.
const skillsRepo = 'https://github.com/TaisNiklis/Portfolio/tree/main/.claude/skills';
export const skills = [
  {
    name: 'Case Study Writer',
    folder: 'case-study-writer',
    text: 'Turns raw project notes, briefs and metrics into a case study a hiring manager can scan in 30 seconds. Never invents numbers: gaps become questions.',
    points: ['13-section structure', 'Gap check, at most 5 questions', 'Quality checklist before handoff'],
    href: `${skillsRepo}/case-study-writer`,
  },
  {
    name: 'UI Shots',
    folder: 'ui-shots',
    text: 'Turns a screenshot, a live page or a Figma frame into a presentation shot: the screen in a device or frame, on a background, at an exact size.',
    points: ['25 presets in a style library', 'Editable SVG layers for Figma', 'Drops the shot straight into a case'],
    href: `${skillsRepo}/ui-shots`,
  },
] as const;

export const experience = [
  { years: '2025–26', company: 'ANODA', role: 'Product Designer, covering for the Design Lead' },
  { years: '2022–25', company: 'Pinta Webware', role: 'Product Designer' },
  { years: '2023–24', company: 'Bleakers', role: 'UI/UX Designer, part-time' },
] as const;

// Kind words, laid out as in Figma (Section · Kind words). x is % of the board width, y is px; r is the CSS rotation.
// `original` is a screenshot of the message as it was sent; it shows when you hover or tap the card.
// A note shows a short `quote`; hover or focus unfolds it to the whole review in `full` (one string per paragraph).
// Clicking a card with an `original` opens that screenshot full screen.
// kind: 'message' = a chat or LinkedIn-style card, 'note' = a sticky note.
export const testimonials = [
  { kind: 'message', tone: 'blue', name: 'Ruslan Haidamashko', meta: 'CEO, Pinta Webware · Telegram', avatar: ruslanPhoto, original: ruslanOriginal, originalLang: 'Ukrainian', quote: 'Taisiia and I have known each other for about five years. She worked as a designer on our team, and during that time we collaborated on Teraz Platform, DentArt, AdSee, Hotmind, and MySiteBoost. I appreciated that I could always just talk to her about a task, find a solution together, and refine the design. I would gladly work with her again.', x: 0, y: 22, w: 500, r: -2.5 },
  {
    kind: 'note', tone: 'amber', name: 'Lada Kobyk', meta: 'Product Designer, ANODA · LinkedIn', original: ladaOriginal,
    quote: 'I learned a lot just by watching how she works!',
    full: [
      'I had the pleasure of working with Taisiia at ANODA, and it was a really great experience.',
      'Taisiia is a strong Product Designer who always focuses on making interfaces easier and more convenient for users. She pays close attention to every detail, which is so important in product design and she always delivers her work at the highest level.',
      'She gives clear, constructive feedback and often suggests new ideas to improve the product. Thanks to this, working with her is easy and comfortable, and the results she delivers for clients are excellent.',
      'On every project she was very professional, and I truly admired her design skills. I learned a lot just by watching how she works!',
    ],
    x: 7, y: 309, w: 290, r: -4,
  },
  { kind: 'message', tone: 'ink', name: 'Karyna Yeremeieva', meta: 'HR Manager, ANODA · LinkedIn', avatar: karinaPhoto, quote: 'I had the pleasure of working with Taisia at ANODA, where I was the HR manager. Taisia is a designer with a really strong sense of UX: her interfaces are clear, logical and built around how people actually use the product. From the HR side, I valued how easy she is to work with. She communicates openly, takes feedback calmly and is a reliable teammate. I’m happy to recommend Taisia to any team looking for a thoughtful designer with strong UX skills.', x: 12.06, y: 540, w: 480, r: 2.5 },
  { kind: 'message', tone: 'amber', name: 'Diana', meta: 'Client, freelance project · Telegram', avatar: dianaPhoto, original: dianaOriginal, originalLang: 'Ukrainian', quote: [
    'Working with you was a real pleasure!',
    'I really like your approach to work: your strategic thinking, creativity and understanding of UX. I especially value that you don’t start with the visuals but with planning: building the product logic and working through user scenarios and user flows. You understand not only how a product should look, but also how it should work and how developers will later build it.',
    'I’d also like to mention our communication. As a client, I found it extremely comfortable to work with you. I shared my ideas, and you didn’t just listen to them: you added to them, improved them and suggested solutions that made the product even better.',
    'I really appreciate your ability to think independently, take initiative and look at the product more broadly than just from a designer’s point of view. That is truly valuable and, in my experience, a rather rare quality.',
    'Thank you for your commitment, your professionalism, and for making the process of creating the product so comfortable and interesting. I’ll be very glad to work with you on future projects!',
  ], x: 59.5, y: 0, w: 500, r: 2 },
  { kind: 'message', tone: 'blue', name: 'Ihlas Ishankulyiev', meta: 'Product Designer, ANODA · LinkedIn', avatar: ihlasPhoto, original: ihlasOriginal, quote: 'I really enjoyed working with Taisiia and having her as part of the team. She’s a skilled designer who combines a thoughtful approach to design with strong attention to detail. What I particularly appreciated about Taisiia was her ability to communicate ideas clearly, provide constructive feedback, and make collaboration feel effortless. She’s reliable, proactive, and genuinely cares about the quality of her work.', x: 45.6, y: 505, w: 470, r: -2 },
  { kind: 'note', tone: 'paper', name: 'Mike', meta: 'Client, NDA Project', quote: 'We appreciate your flexibility with the changing requirements and working with us!', x: 64.5, y: 200, w: 280, r: 4 },
] as const;
