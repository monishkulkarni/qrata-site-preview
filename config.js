/* Qrata homepage data. Edit this file to add a use case, a region or a stat.
   Do not invent numbers. Always say "our AI agent".
   Deel may be named as the US employment partner for Augment.
   Never name Nickel. Visitors never open roles: our AI agent and the
   Qrata team do. See README.md. */
window.QRATA = {
  asOf: '5 December 2026',
  heroVariant: 'B',
  showSignup: false,

  /* Team-level heroes. B is the default. Override with ?hero=A for review. */
  heroVariants: {
    A: {
      headlineHtml: 'Build your team<br class="br-m"> anywhere.<br class="br-m"><br class="br-d">Our AI agent<br class="br-m"> does the work.<br class="br-m"><br class="br-d">You make the calls.',
      headline: 'Build your team anywhere. Our AI agent does the work. You make the calls.',
      sub: 'US, India and beyond. An advisor on the judgement.'
    },
    B: {
      headlineHtml: 'Build and run your team,<br class="br-m"> anywhere.<br class="br-m"><br class="br-d">Our AI agent<br class="br-m"> does the work.<br class="br-m"><br class="br-d">You make the calls.',
      headline: 'Build and run your team, anywhere. Our AI agent does the work. You make the calls.',
      sub: 'US, India and beyond. Specialists when you need them. An advisor on the judgement.'
    }
  },

  ctas: {
    intel: { label: 'Try our intel', href: '#intel' },
    plan: { label: 'Get my team plan', href: '#intel' },
    start: {
      label: 'Start free',
      /* Customer sign-up could not be confirmed on 5 Dec 2026 (see _signup/finding.md). */
      href: 'https://app.qrata.ai',
      note: ''
    },
    advisor: { label: 'Talk to an advisor', email: 'monish.kulkarni@qrata.ai', subject: 'Talk to an advisor' }
  },

  /* Primary planner in the hero. Stuck-role is a secondary mode, rendered lower.
     endpoint is a placeholder: leave empty so nothing is sent. */
  intel: {
    endpoint: '',
    source: 'qrata.ai home v10.1',
    promise: 'Role mix, where to build, pay ranges, time to build.',
    briefLabel: 'Team or roles',
    briefPlaceholder: 'Roles, or a short brief for the team',
    locationLabel: 'Where',
    emailLabel: 'Email',
    emailPlaceholder: 'you@company.com',
    button: 'Get my team plan',
    locations: [
      { id: 'india', name: 'India', region: 'india' },
      { id: 'us', name: 'US', region: 'us' },
      { id: 'other', name: 'Other', region: 'other' }
    ],
    families: [
      { row: 'AI, ML and data', keywords: ['ai', 'ml', 'machine learning', 'data', 'scientist', 'llm'] },
      { row: 'Heads and directors', keywords: ['head', 'director', 'vp', 'vice president', 'chief', 'cto', 'cpo'], seniority: 'head' },
      { row: 'Product and design', keywords: ['product', 'design', 'ux', 'ui'] },
      { row: 'Backend and full-stack', keywords: ['backend', 'back-end', 'full stack', 'full-stack', 'fullstack', 'software', 'engineer', 'developer', 'devops', 'sde', 'qa'] }
    ],
    payMap: 'indiaPayMap',
    thanks: {
      title: 'Thanks. We are preparing your team plan.',
      line: 'An advisor will email the role mix, where to build, pay ranges and time to build.',
      indiaLead: 'Pay we can show now, from offers we placed in India.',
      noMatch: 'Every group we have, from our India offers.',
      rangeNote: 'All levels in this group.',
      smallNote: 'Small sample.',
      usLead: 'For teams outside India, your plan comes by email.',
      usSub: 'We do not publish US pay figures yet.',
      again: 'Start another plan'
    },
    stuck: {
      title: 'Role already stuck?',
      promise: 'Why it is stuck, pay and market size.',
      jdLabel: 'Role',
      jdPlaceholder: 'Paste the role',
      button: 'Find out why',
      thanksTitle: 'Thanks. Our AI agent is reading it.',
      thanksLine: 'Your advisor will email why it is stuck, the pay and the market size.'
    }
  },

  /* One team view in the hero. Example data only. */
  teamView: {
    title: 'Your team',
    badge: 'Example',
    caption: 'Our AI agent searches. An advisor reviews. You decide.',
    columns: ['Role', 'Where', 'How', 'Status'],
    rows: [
      { role: 'Founding Backend Engineer', where: 'Bengaluru', how: 'Build', status: 'On our EOR', health: 'Healthy' },
      { role: 'Senior ML Engineer', where: 'Bengaluru', how: 'Build', status: 'On our EOR', health: 'Healthy' },
      { role: 'Product Designer', where: 'Mumbai', how: 'Search', status: 'Offer accepted', health: '' },
      { role: 'QA Lead', where: 'Pune', how: 'Search', status: 'Shortlist ready', health: '' },
      { role: 'ML specialist', where: 'US, via Deel', how: 'Augment', status: 'Month 2 of 9', health: '' }
    ]
  },

  close: {
    title: 'A plan for your team.',
    cta: 'plan'
  },

  regions: [
    { id: 'us', name: 'US' },
    { id: 'india', name: 'India' }
  ],

  /* Build first: three equal ways to build a team. */
  useCases: [
    {
      id: 'build',
      name: 'Build',
      line: 'Your India team, on our EOR.',
      pay: 'Monthly, in USD.',
      cta: { label: 'Plan your India team', subject: 'Qrata Build' },
      regions: ['india']
    },
    {
      id: 'search',
      name: 'Search',
      line: 'Senior hires, on evidence.',
      pay: 'Fee when you hire.',
      cta: { label: 'Start a search with an advisor', subject: 'Qrata Search' },
      regions: ['us', 'india']
    },
    {
      id: 'augment',
      name: 'Augment',
      line: 'Specialists, by the month.',
      pay: 'India, or the US via Deel.',
      cta: { label: 'Request a specialist', subject: 'Qrata Augment' },
      regions: ['us', 'india']
    }
  ],

  steps: {
    title: 'How it works.',
    items: [
      { n: '01', title: 'Plan the team', who: 'Our AI agent, an advisor' },
      { n: '02', title: 'Map the market', who: 'Our AI agent' },
      { n: '03', title: 'Make the call', who: 'Your advisor' },
      { n: '04', title: 'You decide', who: 'You', you: true }
    ]
  },

  /* Optional feature cards. Hidden by default; turn on as agentic work ships. */
  platform: {
    title: '',
    sub: '',
    cards: [
      {
        id: 'coming',
        title: 'New AI agent features are on the way.',
        one: '',
        visual: 'coming',
        span: 'full',
        optional: true,
        enabled: false
      }
    ]
  },

  toolsLine: 'Works in Slack and email.',

  stats: {
    indiaJoin: {
      id: 'indiaJoin',
      region: 'india',
      asOf: '5 December 2026',
      headline: true,
      value: '22 days',
      label: 'Offer to joining, 68 India engineers',
      n: 68,
      since: 'April 2024'
    },
    indiaPay: {
      id: 'indiaPay',
      region: 'india',
      asOf: '5 December 2026',
      headline: true,
      value: '₹26L',
      label: 'Median, 104 India backend offers',
      n: 104,
      median: 26,
      p25: 18.2,
      p75: 38.2,
      axisMax: 100,
      since: 'April 2024'
    },
    curium: {
      id: 'curium',
      region: 'india',
      asOf: '5 December 2026',
      headline: true,
      value: '3 hires',
      label: 'Curium, in under three weeks'
    }
  },

  payMaps: {
    indiaPayMap: {
      region: 'india',
      asOf: '5 December 2026',
      title: 'India pay',
      subtitle: 'Our placed offers in India',
      since: 'April 2024',
      unit: '₹L',
      axisMax: 100,
      rows: [
        { name: 'Backend and full-stack', n: 104, p25: 18.2, median: 26, p75: 38.2 },
        { name: 'Product and design', n: 15, p25: 22.4, median: 29, p75: 34.5 },
        { name: 'Heads and directors', n: 36, p25: 20.9, median: 30, p75: 45.8 },
        { name: 'AI, ML and data', n: 18, p25: 32, median: 50, p75: 64 }
      ]
    }
  },

  numbersTitle: 'Our own offers, in India.',

  names: {
    label: '',
    items: ['Curium', 'Heymarket', 'Nenu', 'TestSigma', 'Arcana']
  },

  quotes: [
    {
      text: 'Qrata’s advice… fixed a lot of alignment issues that led to better candidate quality & a higher offer acceptance rate.',
      name: 'Ameet Deshpande',
      role: 'CTO, Curium'
    },
    {
      text: 'Most partners struggle to grasp our technical expectations, but Qrata understood it instantly.',
      name: 'Guru Prasad',
      role: 'TestSigma'
    },
    {
      text: 'The team operated like an extension of our in-house HR team.',
      name: 'Siva Visakan Sooriyan',
      role: 'Arcana'
    }
  ],

  footer: {
    places: 'Mumbai and Philadelphia',
    year: 2026,
    links: [
      { label: 'Jobs at our clients', href: '#' },
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' }
    ]
  }
};
