export const caseStudies = [
  {
    id: 'fintech-pivot',
    title: 'FinTech Pivot: 3x Conversion in 6 Weeks',
    client: 'PayFlow',
    industry: 'FinTech',
    objective: 'Increase sign-ups',
    budget: 75000,
    timeline: '6 weeks',
    channels: ['LinkedIn Ads', 'Content Marketing', 'Email Sequences'],
    results: {
      conversions: '3x increase',
      roi: '240%',
      cac: 'Reduced by 45%',
    },
    story: [
      {
        phase: 'Discovery',
        description: 'We identified that CFOs were engaging heavily with educational content about embedded finance, but the landing pages were too product-focused.',
      },
      {
        phase: 'Hypothesis',
        description: 'Shifting from product features to ROI calculators and industry benchmarks would reduce friction and increase trial sign-ups.',
      },
      {
        phase: 'Execution',
        description: 'We launched a LinkedIn nurture campaign targeting CFOs with interactive tools, paired with a new landing page that featured peer comparisons and instant ROI estimators.',
      },
      {
        phase: 'Outcome',
        description: 'Sign-ups tripled in 6 weeks. CAC dropped 45%. The client extended the campaign and adopted the content strategy company-wide.',
      },
    ],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
  },
  {
    id: 'saas-relaunch',
    title: 'SaaS Relaunch: From 0 to 1K MRR in 30 Days',
    client: 'FlowMetrics',
    industry: 'SaaS',
    objective: 'Generate pipeline',
    budget: 50000,
    timeline: '30 days',
    channels: ['Product Hunt', 'Reddit', 'Indie Hackers', 'Twitter'],
    results: {
      conversions: '1,200 trials',
      roi: '180%',
      cac: '$42 per trial',
    },
    story: [
      {
        phase: 'Discovery',
        description: 'The client had launched on Product Hunt before with minimal traction. We noticed their messaging was feature-heavy and lacked emotional resonance.',
      },
      {
        phase: 'Hypothesis',
        description: 'A community-first relaunch with founder storytelling and generous freemium would build trust and virality.',
      },
      {
        phase: 'Execution',
        description: 'We coordinated a synchronized launch across Product Hunt, Indie Hackers, and Twitter. The founder shared a candid thread about their near-failure pivot story, paired with lifetime deals for early supporters.',
      },
      {
        phase: 'Outcome',
        description: '1,200 trials in 30 days, with 8% converting to paid. The story went viral and was featured in 3 newsletters, driving ongoing organic growth.',
      },
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
  },
  {
    id: 'ecommerce-retention',
    title: 'E-Commerce: 60% Retention Lift via SMS',
    client: 'ThreadCo',
    industry: 'E-Commerce',
    objective: 'Increase LTV',
    budget: 35000,
    timeline: '8 weeks',
    channels: ['SMS Marketing', 'Email', 'Loyalty Program'],
    results: {
      conversions: '60% retention increase',
      roi: '320%',
      cac: 'Revenue per customer +$87',
    },
    story: [
      {
        phase: 'Discovery',
        description: 'ThreadCo had strong acquisition but poor retention. Most customers bought once and never returned. Email open rates were declining.',
      },
      {
        phase: 'Hypothesis',
        description: 'SMS with personalized styling tips and exclusive drops would create urgency and deepen brand loyalty.',
      },
      {
        phase: 'Execution',
        description: 'We segmented customers by purchase history and launched SMS campaigns with styling advice, early access to drops, and a tiered loyalty program. Messages were crafted to feel like texts from a personal stylist.',
      },
      {
        phase: 'Outcome',
        description: 'Repeat purchase rate jumped 60%. Average customer value increased by $87. SMS became their highest-ROI channel.',
      },
    ],
    image: 'https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?w=800&q=80',
  },
];

export const packages = [
  {
    slug: 'sprint',
    name: 'Sprint',
    tagline: '2-week rapid test',
    price: '$15,000',
    duration: '2 weeks',
    bestFor: 'Single-channel validation or quick win',
    includes: [
      'One primary channel (Ads, Content, Email, or Social)',
      'Landing page optimization',
      'Creative production (3 variants)',
      'Real-time analytics dashboard',
      'Weekly sync + final debrief',
      'Full campaign playbook',
    ],
    outcomes: [
      'Validated hypothesis',
      'Clear ROI metrics',
      'Replicable playbook',
    ],
    cta: 'Start a Sprint',
  },
  {
    slug: 'pilot',
    name: 'Pilot',
    tagline: '6-week integrated campaign',
    price: '$45,000',
    duration: '6 weeks',
    bestFor: 'Multi-channel experiments + iterative optimization',
    includes: [
      'Up to 3 channels (Ads, SEO, Email, Social, Content)',
      'A/B testing & creative iteration',
      'Audience research & segmentation',
      'Full funnel tracking',
      'Bi-weekly strategy sessions',
      'Post-campaign outcome report',
    ],
    outcomes: [
      'Scalable channel mix',
      'Optimized conversion paths',
      'Clear unit economics',
    ],
    cta: 'Book a Pilot',
    featured: true,
  },
  {
    slug: 'lab-partner',
    name: 'Lab Partner',
    tagline: 'Ongoing growth partnership',
    price: 'Custom',
    duration: '3+ months',
    bestFor: 'Continuous experimentation & sustained growth',
    includes: [
      'Full-spectrum marketing (All channels)',
      'Dedicated growth strategist',
      'Monthly experiment roadmap',
      'Creative team on retainer',
      'Advanced attribution & analytics',
      'Quarterly business reviews',
    ],
    outcomes: [
      'Predictable pipeline',
      'Reduced CAC over time',
      'Scalable growth engine',
    ],
    cta: 'Become a Partner',
  },
];

export const testimonials = [
  {
    id: 1,
    quote: "Outcome Lab doesn't just run ads—they test hypotheses. In 6 weeks, they found our best-performing channel and cut our CAC in half.",
    author: 'Sarah Chen',
    role: 'VP Marketing, PayFlow',
    image: 'https://i.pravatar.cc/150?img=1',
  },
  {
    id: 2,
    quote: "Most agencies deliver reports. Outcome Lab delivers outcomes. They move fast, test smart, and actually care about our bottom line.",
    author: 'Marcus Reid',
    role: 'Founder, FlowMetrics',
    image: 'https://i.pravatar.cc/150?img=3',
  },
  {
    id: 3,
    quote: "We've worked with 5 agencies. Outcome Lab is the first that treated our budget like their own money. Every dollar had a clear hypothesis behind it.",
    author: 'Emma Torres',
    role: 'CMO, ThreadCo',
    image: 'https://i.pravatar.cc/150?img=5',
  },
];

export const proofMetrics = [
  { label: 'Avg. ROI', value: 240, suffix: '%', duration: 2000 },
  { label: 'Tests Run', value: 187, suffix: '+', duration: 2500 },
  { label: 'Clients', value: 34, suffix: '', duration: 2000 },
  { label: 'Weeks to First Win', value: 3, suffix: '', duration: 1500 },
];

export const industries = [
  'FinTech',
  'SaaS',
  'E-Commerce',
  'HealthTech',
  'B2B Services',
  'Consumer Tech',
  'Education',
  'Other',
];

export const objectives = [
  'Increase sign-ups',
  'Generate pipeline',
  'Boost conversions',
  'Increase LTV',
  'Improve retention',
  'Launch new product',
  'Validate market',
  'Other',
];
