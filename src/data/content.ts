export interface EssaySample {
  id: string;
  issue: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  excerpt: string[];
}

export interface ProductItem {
  id: 'linkedin-os' | 'content-os' | 'free-guides';
  index: string;
  name: string;
  tagline: string;
  priceLabel: string;
  audience: string;
  bullets: string[];
  outcome: string;
  ctaLabel: string;
  details: string;
  featured?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  { id: 'essays', label: 'Essays', href: '#essays' },
  { id: 'products', label: 'Products', href: '#products' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'sponsor', label: 'Sponsor', href: '#sponsor' },
  { id: 'book', label: 'Book', href: '#book' },
];

export const SAMPLE_ESSAYS: EssaySample[] = [
  {
    id: 'essay-142',
    issue: 'Sample essay',
    category: 'Business Design',
    readTime: '5 min read',
    title: 'The quiet math behind a calm one-person business',
    summary: 'Why most solo founders copy agency habits that destroy the exact freedom they left a job to find.',
    excerpt: [
      'When I left my executive role in 2019, I did what most ambitious people do. I tried to rebuild a smaller version of the company I had just escaped.',
      'I took every meeting. I said yes to work I didn’t respect. I confused being busy with building something durable. Within ninety days, I had recreated the exact burnout I promised I was done with.',
      'The turning point came from writing down one uncomfortable question: what if revenue grew, while my calendar got smaller? That single constraint forced every offer, tool, and habit to justify its place in my week.',
    ],
  },
  {
    id: 'essay-138',
    issue: 'Sample essay',
    category: 'Writing',
    readTime: '4 min read',
    title: 'Write for one person who had your exact problem two years ago',
    summary: 'Forget clever hooks and viral formulas. Clarity beats volume almost every time.',
    excerpt: [
      'Most people freeze in front of a blank page because they imagine a crowded auditorium staring back at them.',
      'A better room has one chair. In it sits a slightly younger version of you—smart, capable, tired of noisy advice, and looking for one clear next step.',
      'Write the note you wish someone had slid across the table back then. Keep the sentences short. Leave out the throat-clearing. Readers can feel the difference before the second paragraph.',
    ],
  },
  {
    id: 'essay-131',
    issue: 'Sample essay',
    category: 'Work & Life',
    readTime: '5 min read',
    title: 'You don’t need a ten-year plan. You need a better Tuesday.',
    summary: 'Grand visions are flattering. Ordinary days are where a career actually gets built.',
    excerpt: [
      'I used to measure my life in five-year decks and quarterly targets. On paper, things looked tidy. In real life, I was always waiting for a future month when things would finally slow down.',
      'That month never arrives on its own. You have to design an ordinary week you actually like living inside—one with deep work in the morning, real lunch breaks, and evenings that belong to you.',
      'Fix Tuesday first. Stack fifty good Tuesdays in a row, and the ten-year plan mostly takes care of itself.',
    ],
  },
  {
    id: 'essay-126',
    issue: 'Sample essay',
    category: 'Offers',
    readTime: '6 min read',
    title: 'Stop selling hours before you outgrow the ceiling',
    summary: 'A practical breakdown of turning hard-won experience into simple, repeatable digital products.',
    excerpt: [
      'Trading time for money isn’t a mistake. It’s the cleanest way to learn what people actually pay for, in their own words, with real stakes attached.',
      'The mistake is staying there forever after you’ve solved the same problem twenty times in a row. At that point, your process is already a system—it just lives inside your head.',
      'Write it down. Strip out the filler. Package it so a busy person can get the result without booking a call with you.',
    ],
  },
  {
    id: 'essay-119',
    issue: 'Sample essay',
    category: 'Perspective',
    readTime: '5 min read',
    title: 'The honest trade-offs nobody puts in their highlight reel',
    summary: 'Working alone brings unmatched autonomy. It also brings quiet doubts you have to carry yourself.',
    excerpt: [
      'People love talking about working from anywhere and keeping 90% margins. Far fewer mention what it feels like on a slow Thursday when an idea falls flat and there is no team Slack to blame it on.',
      'Independence isn’t a fairy tale. It’s just a different set of trade-offs—trading corporate politics for personal responsibility, and steady applause for steady ownership.',
      'For me, it’s still the best trade I’ve ever made. Just go into it with your eyes open.',
    ],
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: 'linkedin-os',
    index: '01',
    name: 'The LinkedIn Operating System',
    tagline: 'Grow a real audience and attract opportunities without spending all day in the feed.',
    priceLabel: 'Self-paced system',
    audience: 'For founders, consultants, operators, and creators starting or rebuilding on LinkedIn.',
    bullets: [
      'Profile architecture that turns quiet visitors into inbound leads and subscribers',
      'A repeatable writing rhythm built around clear ideas, not forced engagement',
      'Step-by-step frameworks for comments, DMs, and turning attention into revenue',
      'Lifetime access to updates as the platform evolves',
    ],
    outcome: 'Walk away with a calm, predictable acquisition channel you own—without sounding like a salesperson.',
    ctaLabel: 'Explore LinkedIn OS',
    details: 'Built from over five years of publishing daily and studying what converts trust into real business. Designed to be completed over a single focused weekend and put to work on Monday morning.',
    featured: true,
  },
  {
    id: 'content-os',
    index: '02',
    name: 'The Content Operating System',
    tagline: 'Turn one weekly essay into a full week of thoughtful, consistent publishing.',
    priceLabel: 'Self-paced system',
    audience: 'For writers, solopreneurs, and experts who already have ideas but struggle to publish consistently.',
    bullets: [
      'The exact weekly workflow for writing one flagship piece and repurposing it cleanly',
      'A simple capture-to-publish system so you never stare at a blank page on Monday',
      'Templates for short-form posts, threads, and newsletter issues that keep your voice intact',
      'A realistic two-hour weekly operating cadence you can stick to for years',
    ],
    outcome: 'Publish across your core channels every week while keeping the rest of your calendar open for real work.',
    ctaLabel: 'Explore Content OS',
    details: 'No complex automation stacks or noisy dashboards. Just a lean editorial process built for a business of one, refined across more than 200 weekly editions.',
    featured: true,
  },
  {
    id: 'free-guides',
    index: '03',
    name: 'Free guides & templates',
    tagline: 'Start small with three practical guides delivered the moment you subscribe.',
    priceLabel: 'Included free',
    audience: 'For anyone who wants to test-drive the approach before spending a dollar.',
    bullets: [
      'One-Page Solopreneur Plan template',
      'Saturday Essay writing checklist',
      'Simple offer clarity worksheet',
    ],
    outcome: 'Immediate clarity you can apply in under thirty minutes this weekend.',
    ctaLabel: 'Get the free guides',
    details: 'Join The Saturday Essay at no cost and receive direct links to all three starter guides in your welcome note.',
    featured: false,
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Read',
    when: 'Every Saturday at 8:15 a.m. ET',
    description:
      'Pour a coffee and spend five quiet minutes reading one focused essay on leverage, writing, and designing a calmer career. No filler, no hype.',
  },
  {
    number: '02',
    title: 'Build',
    when: 'Simple systems over hustle',
    description:
      'Apply one idea a week. Document what you know, clarify a single offer, and turn repeatable work into durable assets that don’t require a bigger calendar.',
  },
  {
    number: '03',
    title: 'Compound',
    when: 'On your own terms',
    description:
      'Over months and years, clear writing attracts the right readers, buyers, and opportunities—giving you more autonomy, better work, and more Saturdays.',
  },
];

/** Each week is Mon–Sun. A block is [start, length] as a % of the day. */
export type Week = [number, number][][];

export interface TimelineEntry {
  period: string;
  headline: string;
  body: string;
  caption: string;
  week: Week;
}

// Facts from justinwelsh.me/about. The week drawings are illustrations, not data.
export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    period: '2003–2009',
    headline: 'Failed at everything.',
    body: 'Pharmaceutical sales, three firings, debt, and no real plan. Just the nagging feeling that work must work better than this for somebody.',
    caption: 'A week with no shape',
    week: [[[8, 14], [60, 10]], [[34, 22]], [[70, 18]], [[12, 9], [48, 8]], [[26, 30]], [[55, 14]], []],
  },
  {
    period: '2009–2019',
    headline: 'Built two startups. Burned out.',
    body: 'Started over in door-to-door sales, rose to Chief Revenue Officer and helped build two companies. It looked like success from the outside. Then came a panic attack.',
    caption: 'A week with no room',
    week: [
      [[2, 18], [22, 24], [48, 14], [64, 32]], [[2, 30], [34, 12], [48, 28], [78, 18]], [[2, 12], [16, 34], [52, 20], [74, 22]],
      [[2, 26], [30, 20], [52, 44]], [[2, 16], [20, 28], [50, 24], [76, 20]], [[10, 30], [46, 26]], [[40, 34]],
    ],
  },
  {
    period: '2019',
    headline: 'Walked away.',
    body: 'Left the executive job to work for himself. No investors and no grand launch, just writing plainly online about what he’d learned.',
    caption: 'A week with nothing in it',
    week: [[], [], [], [], [], [], []],
  },
  {
    period: 'Today',
    headline: 'A business of one, on his own terms.',
    body: 'No employees. No outside funding. A $15M+ solo business, more than 200,000 newsletter readers, and most Fridays off.',
    caption: 'A week that fits',
    week: [[[10, 26]], [[10, 34]], [[10, 26]], [[10, 34]], [], [], []],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-free',
    question: 'Is the newsletter really free?',
    answer:
      'Yes. The Saturday Essay is completely free to read, supported by a small number of relevant sponsors. You also get immediate access to three starter guides when you join, and you can unsubscribe in one click at any time.',
  },
  {
    id: 'faq-when',
    question: 'When does each issue arrive?',
    answer:
      'Every Saturday morning at 8:15 a.m. ET. Each issue is designed to take about five minutes to read with a cup of coffee—one practical idea, zero filler.',
  },
  {
    id: 'faq-start',
    question: 'Which product should I start with?',
    answer:
      'If you are trying to build an audience and attract clients on LinkedIn from scratch, start with The LinkedIn Operating System. If you already have an audience or expertise and want a lean weekly workflow to publish consistently, start with The Content Operating System. Still unsure? Read the free Saturday Essay for a few weeks first.',
  },
  {
    id: 'faq-sponsor',
    question: 'How do sponsorships work?',
    answer:
      'Each edition features a limited placement in front of 200,000+ solopreneurs, founders, and creators with a 51% average open rate. Placements start at $2,500. Share your product and preferred dates through the sponsorship inquiry form to check open Saturdays.',
  },
];
