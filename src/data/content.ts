/**
 * All site copy lives here so the client can update wording, links and
 * programme details without touching component code.
 */

export const LINKS = {
  backOffice: 'https://my.trigon.gold',
  email: 'info@trigon.gold',
  legal: 'https://trigon.gold/impressum.html',
  youtube: 'https://youtube.com/@trigongoldllcafricachapter?si=xr5uzrSdsIxPCPEd',
  telegram: 'https://t.me/trigongoldafricaofficial',
  whatsappEurope: 'https://wa.me/393510541700',
  whatsappAfrica: 'https://wa.me/2348101666456',
} as const;

export const NAV = [
  { id: 'trigon', label: 'The Trigon' },
  { id: 'why-gold', label: 'Why Gold' },
  { id: 'gold-chart', label: 'Gold Chart' },
  { id: 'ecosystem', label: 'Ecosystem' },
  { id: 'opportunities', label: 'Opportunities' },
  { id: 'journey', label: 'Journey' },
  { id: 'leadership', label: 'Leadership' },
  { id: 'faq', label: 'FAQ' },
  { id: 'socials', label: 'Socials' },
] as const;

export type Force = {
  key: 'extraction' | 'engineering' | 'strategy';
  title: string;
  word: string;
  icon: string;
  text: string;
};

export const FORCES: Force[] = [
  {
    key: 'extraction',
    title: 'Extraction',
    word: 'Precision',
    icon: '/assets/icon-extraction.png',
    text: 'Physical Gold within the ecosystem originates from responsible extraction by independent producers.',
  },
  {
    key: 'engineering',
    title: 'Engineering',
    word: 'Strategy',
    icon: '/assets/icon-engineering.png',
    text: 'Refining and processing are undertaken within established production networks to achieve quality and traceability.',
  },
  {
    key: 'strategy',
    title: 'Strategy',
    word: 'Permanence',
    icon: '/assets/icon-strategy.png',
    text: 'TRIGON supports the Platform and member experience that connects these elements within the wider ecosystem.',
  },
];

export const ECOSYSTEM = [
  {
    n: '01',
    title: 'Extraction',
    text: 'Physical Gold within the ecosystem originates from responsible extraction by independent producers.',
  },
  {
    n: '02',
    title: 'Processing',
    text: 'Refining and processing are undertaken within established production networks for purity, yield and full traceability.',
  },
  {
    n: '03',
    title: 'Global logistics',
    text: 'Refined output moves through an international corridor of secure custody, compliance and delivery into established markets.',
  },
  {
    n: '04',
    title: 'Long-term stewardship',
    text: 'The Platform supports structured ownership and long-term planning around Physical Gold within the wider ecosystem.',
  },
];

export type OpportunityIcon = 'bonus' | 'portfolio' | 'team' | 'leader' | 'globe';

export const OPPORTUNITIES: { icon: OpportunityIcon; title: string; text: string }[] = [
  {
    icon: 'bonus',
    title: 'Direct Bonus Opportunities',
    text: 'Different bonus rates are presented for eligible gold purchases, based on the plan duration you select.',
  },
  {
    icon: 'portfolio',
    title: 'Recurring Portfolio Opportunities',
    text: 'Build a portfolio while participating in a structured system designed for long-term engagement.',
  },
  {
    icon: 'team',
    title: 'Team Volume & Matching Bonuses',
    text: 'Opportunities connected to team development, accumulated volume and leadership performance.',
  },
  {
    icon: 'leader',
    title: 'Leadership Growth',
    text: 'Progress through defined levels as you develop your business and your network.',
  },
  {
    icon: 'globe',
    title: 'Global Sales Opportunities',
    text: 'A platform designed with eligible global participation in mind — multi-device and multi-region ready.',
  },
];

export const JOURNEY = [
  {
    title: 'Discover',
    kicker: 'Learn the model',
    text: 'Understand how physical gold ownership, business participation and performance-based rewards fit together in one structured design.',
    points: ['Speak with your sponsor or our team', 'Review the official TRIGON presentation', 'Ask the TRIGON assistant anything, any time'],
  },
  {
    title: 'Own',
    kicker: 'Choose your gold plan',
    text: 'Select an eligible gold purchase and the plan duration that fits your goals. Duration shapes the direct bonus rate presented for that plan.',
    points: ['Physical Gold at the core', 'Plan durations to match your horizon', 'Direct bonus presented per plan'],
  },
  {
    title: 'Build',
    kicker: 'Grow a portfolio',
    text: 'Add to your position over time and track growth from a single member dashboard built for long-term engagement.',
    points: ['Recurring portfolio opportunities', 'Real-time dashboard overview', 'Transparent plan tracking'],
  },
  {
    title: 'Connect',
    kicker: 'Develop your team',
    text: 'Introduce others to the platform and develop a team. Team volume and matching bonuses reflect the strength of the network you build.',
    points: ['Team volume tracking', 'Matching bonus qualification', 'Genealogy view of your network'],
  },
  {
    title: 'Lead',
    kicker: 'Rise through the levels',
    text: 'As leadership criteria are met, your level updates automatically and new performance rewards unlock.',
    points: ['Automated level progression', 'Milestone-based rewards', 'Recognition across the global network'],
  },
];

/** Generic level labels — replace with official rank names from the presentation. */
export const LEVELS = [
  { name: 'Member', text: 'Your foundation: an active gold plan and access to the member dashboard.' },
  { name: 'Builder', text: 'You begin introducing others and your first team volume is recorded.' },
  { name: 'Partner', text: 'A growing, balanced team unlocks matching bonus opportunities.' },
  { name: 'Leader', text: 'Sustained volume and developed leaders below you mark real leadership.' },
  { name: 'Ambassador', text: 'The highest tier — recognised for building an enduring global organisation.' },
];

export const FAQS = [
  {
    q: 'What is TRIGON?',
    a: 'TRIGON — Wealth by Design is a technology and business administration Platform supporting an international Physical Gold ecosystem. It combines gold ownership, business participation and performance-based reward opportunities in one structured model.',
  },
  {
    q: 'How do direct bonuses work?',
    a: 'Different bonus rates are presented for eligible gold purchases based on the plan duration you select. Full current rates and eligibility conditions are shown in the official presentation and inside the Back Office.',
  },
  {
    q: 'Do I have to build a team?',
    a: 'No. You can focus on gold ownership and your own portfolio. Team volume, matching bonuses and leadership levels are additional opportunities for those who choose to develop a network.',
  },
  {
    q: 'Can I join from outside the UAE?',
    a: 'TRIGON is designed with eligible global participation in mind. Availability can depend on local regulations in your country — contact us to confirm eligibility where you live.',
  },
  {
    q: 'Where do I log in?',
    a: 'Existing members can access the Back Office at my.trigon.gold, where plans, portfolio growth, team volume and bonus tracking are available.',
  },
  {
    q: 'Who operates TRIGON?',
    a: 'TRIGON is the trading brand of Trigon - F.Z.E, registered in Media City, Dubai, United Arab Emirates (registration number 57333).',
  },
];

export type WhyGoldIcon = 'shield' | 'vault' | 'liquidity' | 'reserve';

export const WHY_GOLD: { icon: WhyGoldIcon; tag: string; title: string; text: string }[] = [
  {
    icon: 'shield',
    tag: 'Preservation',
    title: 'Inflation & Currency Shield',
    text: 'Over centuries of monetary cycles, physical gold has defended purchasing power as fiat currencies steadily lose real value.',
  },
  {
    icon: 'vault',
    tag: 'Independence',
    title: 'Zero Counterparty Risk',
    text: 'Allocated physical bullion carries intrinsic value on its own — it does not rely on any bank, issuer or digital ledger remaining solvent.',
  },
  {
    icon: 'liquidity',
    tag: 'Borderless',
    title: 'Global Liquidity & Recognition',
    text: 'Recognised and actively settled across Dubai, London, Zurich, Singapore and Africa — gold converts cleanly across borders and currencies.',
  },
  {
    icon: 'reserve',
    tag: 'Conviction',
    title: 'Sovereign Reserve Anchor',
    text: 'Central banks and long-horizon institutions hold physical gold at historic levels as a foundational hedge against market and geopolitical shocks.',
  },
];

export const GOLD_FUNDAMENTALS = [
  { value: '999.9', label: 'Investment-grade fine bullion purity' },
  { value: '24/7', label: 'Recognised across global trading hubs' },
  { value: '5,000+ yrs', label: 'Unbroken store of tangible value' },
  { value: 'Zero', label: 'Issuer or counterparty dependency' },
] as const;

export type SocialPlatform = 'youtube' | 'telegram' | 'whatsapp';

export type SocialChannel = {
  id: string;
  platform: SocialPlatform;
  name: string;
  badge: string;
  handle: string;
  description: string;
  cta: string;
  href: string;
};

export const SOCIALS: SocialChannel[] = [
  {
    id: 'youtube-africa',
    platform: 'youtube',
    name: 'YouTube',
    badge: 'Video Briefings',
    handle: '@trigongoldllcafricachapter',
    description: 'Watch presentations, Africa Chapter updates, leadership sessions and ecosystem walkthroughs.',
    cta: 'Watch on YouTube',
    href: LINKS.youtube,
  },
  {
    id: 'telegram-africa',
    platform: 'telegram',
    name: 'Telegram',
    badge: 'Official Channel',
    handle: 't.me/trigongoldafricaofficial',
    description: 'Receive official announcements, community schedules and timely gold ecosystem updates.',
    cta: 'Join Telegram',
    href: LINKS.telegram,
  },
  {
    id: 'whatsapp-intl',
    platform: 'whatsapp',
    name: 'WhatsApp',
    badge: 'International Desk',
    handle: '+39 351 054 1700',
    description: 'Connect directly with our international coordination desk for onboarding and plan enquiries.',
    cta: 'Message Desk I',
    href: LINKS.whatsappEurope,
  },
  {
    id: 'whatsapp-africa',
    platform: 'whatsapp',
    name: 'WhatsApp',
    badge: 'Africa Chapter Desk',
    handle: '+234 810 166 6456',
    description: 'Reach our Africa Chapter support desk directly for regional guidance and member assistance.',
    cta: 'Message Desk II',
    href: LINKS.whatsappAfrica,
  },
];

export const COMPANY = {
  name: 'Trigon - F.Z.E',
  address: 'Arenco Tower, Office 003, Floor O, Media City, Dubai, United Arab Emirates',
  registration: '57333',
  disclaimer:
    'TRIGON is the trading brand of Trigon - F.Z.E. The Platform provides technology and business administration services supporting an international Physical Gold ecosystem. Products and services may be supplied by independent third parties under separate contractual arrangements. Information on this website is for general information only and does not constitute financial advice. Bonus and reward opportunities depend on eligibility and performance and are not guaranteed.',
};
