// Site copy and lists in one place, so text edits never touch layout code.
import aiPlatformCover from '../assets/cases/ai-platform-cover.png';
import providerPlatformCover from '../assets/cases/provider-platform-cover.png';
import realEstateReferralCover from '../assets/cases/real-estate-referral-cover.png';
import hrPlatformCover from '../assets/cases/hr-platform-cover.png';
// Card visuals for the home and Work pages (Figma: Section 1, 728 × 460 at 4x)
import ruslanPhoto from '../assets/people/ruslan.jpg';
import karinaPhoto from '../assets/people/karina.jpg';
import aiPlatformCard from '../assets/cases/cards/ai.png';
import providerPlatformCard from '../assets/cases/cards/beauty.png';
import realEstateReferralCard from '../assets/cases/cards/realestate.png';
import hrPlatformCard from '../assets/cases/cards/hr.png';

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
    cv: 'https://taisniklis.github.io/CV/',
    skills: 'https://github.com/TaisNiklis/portfolio/tree/main/.claude/skills/case-study-writer',
  },
};

// Intro video in the second hero card. Drop the file into /public (e.g. public/intro.mp4) and set the name here.
// Empty = the card shows the portrait instead.
export const introVideo = '';

// Selected work. `slug` = a case page on this site; `href` = the case published elsewhere (Behance).
// Cards show title, summary, tags and `card` (the card visual); `cover` is the wide image on the case page.
export const work = [
  {
    slug: 'connected-campaign-lifecycle-ai-platform',
    title: 'AI-powered B2B advertising platform',
    summary: 'Users saw separate tools, not a product. I rebuilt the platform around one Project, a guided campaign flow and an AI assistant inside the work.',
    tags: ['Product design lead', 'AI', 'AdTech', 'Web'],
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
    title: 'Redesigning a service platform for beauty and healthcare',
    summary: 'An inconsistent platform for salons and clinics. I audited it and redesigned services, specialists, branches and profiles into one clear system.',
    tags: ['Product designer', 'Beauty', 'Healthcare', 'Web'],
    cover: providerPlatformCover,
    card: providerPlatformCard,
    facts: ['Product designer', 'Beauty · Healthcare', 'Web', '2026'],
    highlights: [
      'UX audit of the provider web platform',
      'Redesign of services, specialists, branches and profiles',
      'One consistent visual system across the platform',
    ],
    text: 'Service connects customers with beauty and healthcare providers through a mobile app and a web platform. The provider platform supports professionals and businesses in managing services, specialists, branches, and profiles. I audited and redesigned the provider web platform to improve visual consistency and user experience.',
    metrics: [
      { value: '−35%', label: 'development time' },
      { value: '−15%', label: 'project budget' },
    ],
    visual: 'tokens',
  },
  {
    slug: 'three-roles-one-property-lead',
    title: 'Real Estate Referral Platform',
    summary: 'Leads were passed around by hand. I designed one transparent flow for contributors, managers and agents, with roles, tracking and rewards.',
    tags: ['Product designer', 'Real estate', 'Referrals', 'Mobile & web'],
    cover: realEstateReferralCover,
    card: realEstateReferralCard,
    facts: ['Product designer', 'Real estate · Referrals', 'Mobile & web', '2026'],
    highlights: [
      'One lead flow from contributor to manager to agent',
      'Roles and permissions for 3 user types',
      'Lead tracking and rewards that contributors can follow',
    ],
    text: 'Service connects property informants with real estate agents seeking opportunities. Contributors submit leads, track progress, and earn rewards on sales. The design structured a transparent process linking contributors, managers, and agents, respecting their roles and permissions.',
    metrics: [{ value: '3 roles', label: 'One connected ecosystem' }],
    visual: 'roles',
  },
  {
    slug: 'structured-hr-platform-distributed-teams',
    title: 'Complex HR Management Platform',
    summary: 'A rough prototype for distributed teams. I turned it into a structured product for timesheets, payments and documents, on a reusable design system.',
    tags: ['Product designer', 'HR tech', 'Web'],
    cover: hrPlatformCover,
    card: hrPlatformCard,
    facts: ['Product designer', 'HR · Talent operations', 'Web', '2026'],
    highlights: [
      'Audit of a half-built prototype and its documentation',
      'One role model for Talent, Manager and Business',
      'Workspaces, bulk approval and payments confirmed by the business',
      'A design system with 272 component variants',
    ],
    text: 'A recruiting company was building an HR platform for remote teams, but its prototype, documentation and business rules disagreed. I audited the product, defined who does what across three roles and many businesses, designed timesheets, payments and documents, and built a design system. The client accepted the final work without a single revision.',
    metrics: [
      { value: '0', label: 'revisions to the final design' },
      { value: '3', label: 'roles in one permission model' },
    ],
    visual: 'roles',
  },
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
// Karina, Diana (Design Lead) and Ikhlas are drafts written for them to approve: swap in their own words
// once they reply, and drop `draft`.
// kind: 'message' = a chat or LinkedIn-style card, 'note' = a sticky note.
export const testimonials = [
  { kind: 'message', tone: 'blue', name: 'Ruslan Haidamashko', meta: 'CEO, Pinta Webware · Telegram', avatar: ruslanPhoto, quote: 'Taisiia and I have known each other for about five years. She worked as a designer on our team, and during that time we collaborated on Teraz Platform, DentArt, AdSee, Hotmind, and MySiteBoost. I appreciated that I could always just talk to her about a task, find a solution together, and refine the design. I would gladly work with her again.', x: 0, y: 22, w: 500, r: -2.5 },
  { kind: 'note', tone: 'amber', name: 'Diana', meta: 'PM, Freelance', quote: 'It’s rare to find someone who’s this organized and so easy to be on the same page with.', x: 10.9, y: 300, w: 290, r: -4 },
  { kind: 'message', tone: 'ink', name: 'Karina', meta: 'HR, ANODA · LinkedIn', avatar: karinaPhoto, quote: 'I worked with Taisiia at ANODA from the HR side. New designers settled in faster thanks to her: she walked them through our processes and always found time for questions. Calm, reliable and honest in feedback. Any team would be lucky to have her.', x: 31.25, y: 556, w: 480, r: 2.5, draft: true },
  { kind: 'message', tone: 'amber', name: 'Diana', meta: 'Design Lead, ANODA · LinkedIn', quote: 'While I was away, Taisiia covered for me as design lead: she kept client projects moving, reviewed the team’s work and still shipped her own. She digs into messy logic until every role and status makes sense. I trust her with the hardest projects.', x: 61.5, y: 0, w: 460, r: 2, draft: true },
  { kind: 'message', tone: 'blue', name: 'Ikhlas', meta: 'Middle Product Designer, ANODA · Slack', quote: 'We ran a UX audit together, then she led the redesign and I reviewed it. Her files are the cleanest I’ve seen: every state and edge case ready for devs. And she explains her decisions without ego, so reviews felt like a conversation 🙌', x: 67.6, y: 296, w: 430, r: -2, draft: true },
  { kind: 'note', tone: 'paper', name: 'Mike', meta: 'Client, NDA Project', quote: 'We appreciate your flexibility with the changing requirements and working with us!', x: 71.2, y: 560, w: 280, r: 4 },
] as const;
