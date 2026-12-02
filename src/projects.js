// Case study content. Each project gets its own page at #/work/<slug>,
// built by src/pages/Project.jsx. To add a project, add an entry here.
//
// Images are served from Behance's CDN: `be(file)` turns a Behance image file
// name into a full URL. To use a local image instead, put it in /public and
// pass a path like '/work/my-image.jpg'.

const BEHANCE_CDN = 'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/'
const be = (file) => BEHANCE_CDN + file

export const PROJECTS = [
  {
    slug: 'eco-hero',
    name: 'Eco-Hero',
    title: 'Reviving the planet earth of plastic',
    category: 'Climate Tech · Recycling',
    tags: ['Climate Tech', 'Mobile App', 'UX Research', 'Website'],
    summary:
      'A mobile app that connects people with recycling companies, so households can dispose of plastic waste properly and get paid for it.',
    lede:
      'Eco-Hero sits between people and recycling companies. It helps households sort and dispose of plastics, nylon, aluminium and metals, book a collection, and earn something back for every item they recycle.',
    cover: '/hero/eco-hero.jpg',
    behance: 'https://www.behance.net/gallery/168148619/ECO-HERO-Recycling-Case-Study',
    meta: [
      { label: 'My role', value: 'Project Instructor, UI/UX Design & Research' },
      { label: 'Team', value: '12 designers and researchers' },
      { label: 'Duration', value: '2 months · 62+ screens' },
      { label: 'Tools', value: 'Figma, Google Forms, Google Docs' },
    ],
    problem: {
      title: 'Plastic waste is choking our drains, land and sea',
      body: [
        'Plastic waste is a growing problem in Nigeria. It degrades land and marine life, blocks drainage systems, pollutes the air when burned, and ends up in our food chain.',
        'Most people are neither encouraged nor shown how to dispose of waste properly, let alone recycle it. With no easy process, waste gets thrown away carelessly or burned, which only makes things worse.',
      ],
    },
    solution: {
      title: 'Make recycling easy, and worth it',
      body: [
        'Eco-Hero acts as the middle man between recycling companies and the people. It helps users organise their plastic waste, contact recycling companies, book a pickup and receive payment.',
        'The idea is simple: give people value back for their waste, in cash, tokens or recharge cards. For example, ₦20 for every plastic bottle returned, so recycling becomes a habit and less plastic ends up in our drains and seas.',
      ],
    },
    insights: {
      label: 'Research',
      title: 'What we learned before designing',
      sub: 'We surveyed and interviewed adults aged 18 and above, ran an affinity map on the responses, and spoke to recycling companies to understand their side.',
      items: [
        {
          title: 'People want to recycle, but don’t know how',
          body: 'Survey and interview responses showed a clear gap: no simple way to sort waste, find a recycler or get anything back for the effort.',
        },
        {
          title: 'Plastic production keeps climbing',
          body: 'Online research showed plastic production grew by 13 million tons in a single year (2015 to 2016), while high population density makes waste management harder.',
        },
        {
          title: 'Recyclers struggle with behaviour',
          body: 'Recycling companies buy, process and resell waste. Their biggest challenge is getting people to clean and sort their waste before it reaches them.',
        },
      ],
    },
    comparison: {
      title: 'Learning from local recyclers',
      sub: 'Four Nigerian recycling businesses, how they collect, and where technology could help them reach more households.',
      columns: ['Company', 'Based in', 'Has a mobile app', 'What we noticed'],
      rows: [
        ['Scrapays', 'Lagos', 'Yes', 'Good use of technology for collection, but not widely known'],
        ['Recycle Points', 'Yaba, Lagos', 'No', 'Rewards households with vouchers and gifts, but needs an app to grow'],
        ['Waste Points Ltd', 'Lagos', 'No', 'Partners with LAWMA; technology could make individual collection easier'],
        ['Kaltani Waste Mgt', 'Ogun & Lagos', 'No', 'Runs a recycling plant; an app could make household collection more rewarding'],
      ],
      highlight: ['Eco-Hero', 'Nigeria', 'Yes', 'User, company and agent apps, plus rewards for every item recycled'],
    },
    process: [
      { step: 'Empathize', items: ['User research', 'Market research', 'Competitive analysis'] },
      { step: 'Define', items: ['User personas', 'Empathy mapping', 'Problem statement'] },
      { step: 'Ideate', items: ['Brainstorming sessions', 'User flows', 'User journeys'] },
      { step: 'Prototype', items: ['Low fidelity wireframes', 'High fidelity designs'] },
      { step: 'Test', items: ['A/B testing'] },
    ],
    gallery: [
      { src: be('4c400a168148619.643590ef3e8e0.jpg'), caption: 'Empathy map' },
      { src: be('76b84e168148619.643590ef46f86.jpg'), caption: 'User journey' },
      { src: be('e302d6168148619.643590ef3c8af.jpg'), caption: 'Sketches and accessibility considerations' },
      { src: be('be21f2168148619.643590ef39814.jpg'), caption: 'Typography and colours' },
      { src: be('5c3527168148619.643590ef42ef5.jpg'), caption: 'Onboarding, sign in and home screens' },
      { src: be('3c1a32168148619.643590ef4487c.jpg'), caption: 'Company and agent screens' },
      { src: be('e3bcb0168148619.643590ef47c0f.jpg'), caption: 'Other screens' },
      { src: be('fb0893168148619.64371d431ab8c.jpg'), caption: 'Website landing page' },
    ],
    outcome: {
      title: 'What we delivered',
      items: [
        { title: '62+ screens', body: 'Separate experiences for households, recycling companies and collection agents.' },
        { title: 'A landing website', body: 'A marketing site explaining how Eco-Hero works, with app download links.' },
        { title: 'Rewards built in', body: 'Every recycled item earns value back, turning a chore into a habit.' },
      ],
    },
    conclusion:
      'Eco-Hero turns recycling from a chore nobody knows how to do into a simple, rewarding habit, and gives recycling companies a steady, sorted supply of waste.',
  },

  {
    slug: 'sapa-pay',
    name: 'Sapa Pay',
    title: 'QR code payments for a cash-scarce Nigeria',
    category: 'Fintech · Payments',
    tags: ['Fintech', 'Mobile App', 'QR Payments', 'Team Lead'],
    summary:
      'A virtual wallet with QR code payments, designed when Nigerians and small businesses were struggling to get cash.',
    lede:
      'Sapa Pay is a virtual wallet with built-in QR code payments. It gives people a secure, fast way to pay with their phones, so they rely less on cash and unreliable bank transfers.',
    cover: '/hero/sapa-pay.jpg',
    behance: 'https://www.behance.net/gallery/179686737/SAPA-Pay-a-QR-Code-integrated-payment-system',
    meta: [
      { label: 'My role', value: 'Team Lead, Product Designer' },
      { label: 'Team', value: '19 designers, researchers and testers' },
      { label: 'Platform', value: 'Mobile app, light and dark mode' },
      { label: 'Tools', value: 'Figma, Google Docs, Excel' },
    ],
    story: {
      label: 'How it started',
      title: 'A cash crisis, overnight',
      body: [
        'In early 2023, Nigeria’s naira redesign and cashless policy changed how people paid for things almost overnight. Cash withdrawals were limited, bank transfers failed, queues at banks grew long, and cash became scarce just before the elections.',
        'The policy was later reversed by the Supreme Court, but businesses and households were still feeling its effects.',
      ],
    },
    problem: {
      title: 'People couldn’t pay, and businesses couldn’t sell',
      body: [
        'Mrs Bola is a parent who needs to buy things without cash, because cash is scarce and bank transfers keep failing.',
        'She is not alone. Small and medium businesses are struggling to keep running, and people in rural and urban areas alike are facing hardship because of the cash shortage.',
      ],
    },
    solution: {
      title: 'Scan, pay, done',
      body: [
        'We built QR code payments into a virtual wallet, so anyone with a smartphone can pay, transfer and receive money in seconds, without cash or a failing transfer.',
        'The aim was to make Sapa Pay a trusted, flexible wallet that changes how people interact with digital payments.',
      ],
    },
    process: [
      { step: 'Research', items: ['Research plan', 'Surveys and analysis', 'Competitive analysis'] },
      { step: 'Define', items: ['Empathy mapping', 'User personas', 'User stories', 'User journey'] },
      { step: 'Structure', items: ['Information architecture'] },
      { step: 'Design', items: ['Design system', 'Low fidelity', 'High fidelity', 'Dark mode'] },
      { step: 'Test', items: ['Usability testing'] },
    ],
    gallery: [
      { src: be('307051179686737.64fe633303061.jpg'), caption: 'Research plan and design thinking process' },
      { src: be('24c96d179686737.64fe638a368e5.jpg'), caption: 'Research outcome' },
      { src: be('7e07ab179686737.64fe65c447c19.jpg'), caption: 'User personas' },
      { src: be('cd8c5b179686737.64fe66b6c4a16.jpg'), caption: 'Competitive analysis' },
      { src: be('cd37cd179686737.64fe677d5f29d.jpg'), caption: 'Information architecture' },
      { src: be('3332eb179686737.64fe6969aecff.jpg'), caption: 'Design system' },
      { src: be('f7f096179686737.64fe6b6841fff.jpg'), caption: 'Dark mode screens' },
      { src: be('1138b2179686737.64fe6ca3a3544.jpg'), caption: 'High fidelity screens' },
      { src: be('e53f0a179686737.64fe6dd98fa90.jpg'), caption: 'Usability testing' },
    ],
    outcome: {
      title: 'What I brought as team lead',
      items: [
        { title: 'Led a 19-person team', body: 'Coordinated designers, researchers, a UX writer and product testers from research to final screens.' },
        { title: 'Research-led decisions', body: 'Personas, user stories and journeys grounded every flow in how people actually pay.' },
        { title: 'A complete system', body: 'Design system, light and dark mode, and screens tested with real users.' },
      ],
    },
    conclusion:
      'Sapa Pay shows how a small change in how people pay, a QR code instead of cash, can keep households and small businesses moving when the system around them breaks down.',
  },

  {
    slug: 'one-two-way-ticketing',
    name: 'One/Two Way Ticketing',
    title: 'Fixing the train booking gaps that wreck real trips',
    category: 'Transport · Train booking',
    tags: ['Transport', 'Mobile App', 'Product Design', 'Redesign'],
    summary:
      'A train booking app redesign built from three real journeys that went wrong: no return tickets, no seat choice and no way to order food.',
    lede:
      'A redesign of a Nigerian train booking app, built from three real journeys that went wrong. Each story led to a feature: round-trip booking, seat selection and meal pre-orders.',
    cover: be('50856d218940919.67aa0cdaba2e6.png'),
    behance: 'https://www.behance.net/gallery/218940919/OneTwo-Way-Ticketing',
    meta: [
      { label: 'My role', value: 'Product Designer' },
      { label: 'Focus', value: 'Booking, seats and meals' },
      { label: 'Platform', value: 'Mobile app' },
      { label: 'Tools', value: 'Figma, FigJam' },
    ],
    stories: {
      label: 'Three stories, three fixes',
      title: 'Real trips, real frustrations',
      sub: 'Instead of starting from a feature list, I started from what actually went wrong for people using the app.',
      items: [
        {
          title: 'Missed my train, stuck in limbo',
          problem:
            'I planned a same-day trip from Kaduna to Abuja and back, but the app only allowed one-way tickets. By the time I landed in Abuja, the return train was sold out.',
          fix: 'Round-trip booking in one transaction, so travellers secure their return before they leave.',
          image: be('79857c218940919.67aa0cdabaffc.png'),
        },
        {
          title: 'Missed the window seat',
          problem:
            'My dad was excited about his first train ride, but the app assigned seats automatically. There was no seat map and no way to choose a window seat.',
          fix: 'A simple seat map, plus class selection between Economy, Business and First Class.',
          image: be('5d6327218940919.67aa0cdab86bd.png'),
        },
        {
          title: 'Hungry on the Abuja to Kaduna train',
          problem:
            'Fatima wanted to order food for her journey ahead of time. Once the train left, vendors took ages to arrive and the best meals were gone.',
          fix: 'A meal pre-order system, so passengers order before boarding and get food delivered to their seat.',
          image: be('be0cc9218940919.67aa0cdabab12.png'),
        },
      ],
    },
    gallery: [
      { src: be('fad606218940919.67aa0cdab9611.png'), caption: 'Round-trip booking' },
      { src: be('bb8057218940919.67aa0cdab8154.png'), caption: 'Other screens' },
      { src: be('da0369218940919.67aa0cdab8c98.png'), caption: 'Cancel food order flow' },
    ],
    outcome: {
      title: 'The results',
      items: [
        { title: 'Class selection made easy', body: 'Switch between Economy, Business and First Class before finalising a booking.' },
        { title: 'More travel control', body: 'Book exactly the trip you want, one-way or round trip, without restrictions.' },
        { title: 'Seat selection', body: 'Pick a window, aisle, front or back seat on a simple seat map.' },
        { title: 'Meal pre-orders', body: 'Order meals ahead of the journey for a stress-free trip.' },
      ],
    },
    conclusion:
      'Small changes can make a huge difference. Each fix here came from a real trip that went wrong, and together they turn a frustrating booking app into one that lets people plan with confidence.',
  },

  {
    slug: 'transgas',
    name: 'Transgas',
    title: 'Never run out of cooking gas again',
    category: 'Utilities · Delivery',
    tags: ['Delivery', 'Mobile App', 'UX Research', 'Project Lead'],
    summary:
      'A full-scale redesign of a gas ordering and delivery app, so people get cylinders refilled and delivered without queuing at gas stations.',
    lede:
      'Transgas lets people order new gas cylinders or refills and have them delivered to their door. No more running out mid-cooking, queuing at gas stations or carrying heavy cylinders home.',
    cover: '/hero/transgas.jpg',
    behance: 'https://www.behance.net/gallery/157840569/A-full-scale-redesign-of-Transgas',
    meta: [
      { label: 'My role', value: 'Project Lead, UI/UX Instructor' },
      { label: 'Team', value: '7 designers and researchers' },
      { label: 'Platform', value: 'Mobile app' },
      { label: 'Tools', value: 'Figma, Illustrator, Google Docs' },
    ],
    problem: {
      title: 'Running out of gas, with no backup',
      body: [
        'In May 2022, Femi came home from work and started making dinner. Fifteen minutes in, his gas ran out. With no backup and no quick way to get more, he went to bed hungry.',
        'Buying gas in Nigeria is slow, tedious and chaotic. People queue to buy and refill cylinders, then have to carry them home themselves.',
      ],
    },
    solution: {
      title: 'Order gas like you order food',
      body: [
        'Transgas eases the stress of buying gas. Users order new cylinders or refills in the app, and Transgas delivers to their doorstep.',
        'It saves time and effort, and removes the trip to the gas station entirely.',
      ],
    },
    process: [
      { step: 'Research', items: ['User surveys', 'Pain points', 'Competitive analysis'] },
      { step: 'Define', items: ['User personas', 'Empathy mapping', 'User journey map'] },
      { step: 'Ideate', items: ['User flow', 'Wireframes'] },
      { step: 'Design', items: ['Style guide', 'High fidelity screens'] },
      { step: 'Test', items: ['Usability testing', 'Iteration'] },
    ],
    gallery: [
      { src: be('a68550157840569.63803d2fd9fa2.png'), caption: 'Design process' },
      { src: be('6b2b90157840569.63803d2fdfca7.png'), caption: 'Research phase' },
      { src: be('5264fa157840569.63803d2fd92b8.png'), caption: 'User personas' },
      { src: be('70106a157840569.63803d2fdef72.png'), caption: 'Competitive analysis' },
      { src: be('b41054157840569.63803d2fdb981.png'), caption: 'User flow' },
      { src: be('468fa9157840569.63803d2fdac5d.png'), caption: 'Style guide' },
      { src: be('ae2b1d157840569.63803d2fe2333.png'), caption: 'High fidelity screens' },
      { src: be('199317157840569.63803d2fde1bf.png'), caption: 'Usability testing' },
    ],
    outcome: {
      title: 'Lessons and next steps',
      items: [
        { title: 'Research first', body: 'Understanding pain points through proper user research is what leads to solutions that actually work.' },
        { title: 'Iterate constantly', body: 'Consistent research and iteration are what make a product high quality.' },
        { title: 'Lead through strengths', body: 'A team works best when everyone brings their unique skills to the goal.' },
        { title: 'What’s next', body: 'More research and iteration, a full website, and working with developers to bring it to life.' },
      ],
    },
    conclusion:
      'Transgas takes one of the most frustrating chores in a Nigerian home and turns it into a few taps, with gas delivered before you run out.',
  },
]

PROJECTS.push({
  slug: 'msc-website',
  name: 'MSC Website',
  title: 'A digital procurement platform for pharmacies in Nigeria',
  category: 'Live · Health Tech',
  tags: ['Live', 'Health Tech', 'Website', 'Mid-fi to Hi-fi'],
  summary:
    'The marketing website for Medicare Supply Chain, taken from mid-fidelity wireframes to a nine-page high-fidelity design.',
  lede:
    'Medicare Supply Chain (MSC) lets pharmacies across Nigeria order medicines from verified suppliers on mobile and web. I designed its website, from mid-fidelity wireframes to the final high-fidelity pages.',
  cover: '/work/msc/msc-poster.jpg',
  coverVideo: '/work/msc/msc-motion.mp4',
  live: 'https://offsite.msc.store/',
  meta: [
    { label: 'My role', value: 'Design Lead' },
    { label: 'Company', value: 'MediCare Supply Chain' },
    { label: 'Scope', value: 'Website · 9 pages' },
    { label: 'Tools', value: 'Figma' },
  ],
  story: {
    label: 'The brief',
    title: 'Explain a new way to restock, and earn a pharmacy’s trust',
    body: [
      'Many pharmacies still restock through market visits, phone calls and scattered supplier relationships. MSC moves that onto one platform, but a pharmacy owner has to trust it before they register.',
      'The website had one job: explain what MSC does in plain words, show the product, and make the path to registering or downloading the app obvious.',
    ],
  },
  problem: {
    title: 'Get the structure right before the polish',
    body: [
      'I started in mid-fidelity: real headlines and copy, real page structure, greyscale styling and placeholder images.',
      'That let the team agree on what each section says and in what order, without getting stuck on colours or photos too early.',
    ],
  },
  solution: {
    title: 'Then bring it to life',
    body: [
      'In high fidelity, the placeholders became the real product: the web app on a laptop, the mobile app on a phone, and step-by-step cards that show how ordering works.',
      'The teal brand, verified-supplier badges and the “Fake product? Get paid back three times” guarantee all work to build trust.',
    ],
  },
  insights: {
    label: 'Key decisions',
    title: 'What shaped the design',
    sub: 'The choices that moved the page from wireframe to a site pharmacies would trust.',
    items: [
      {
        title: 'Show, don’t just tell',
        body: 'The hero shows the actual web and mobile apps, so a pharmacy owner sees the product before reading about it.',
      },
      {
        title: 'Every step explained',
        body: '“How Pharmacies Join MSC” and “How Order Works” break registration and ordering into short numbered steps, removing the fear of the unknown.',
      },
      {
        title: 'Built for Nigeria',
        body: 'Multi-language support (English, French, Hausa, Igbo and Yoruba) and a clear authenticity guarantee speak to local realities like fake medicines.',
      },
    ],
  },
  processTitle: 'From wireframe to website',
  processSub: 'Structure first, then visual design, then the full set of pages.',
  galleryTitle: 'The designs',
  process: [
    { step: 'Structure', items: ['Sitemap and sections', 'Copy-led layout'] },
    { step: 'Mid-fidelity', items: ['Greyscale wireframes', 'Team review'] },
    { step: 'High-fidelity', items: ['Brand and imagery', 'Product mockups'] },
    { step: 'Expand', items: ['About, Careers, Blog', 'Contact and legal pages'] },
    { step: 'Ship', items: ['Handoff to developers', 'Live at msc.store'] },
  ],
  gallery: [
    { src: '/work/msc/compare.jpg', caption: 'The same hero in mid-fidelity and high-fidelity' },
    { src: '/work/msc/howitworks.jpg', caption: 'How Order Works: six steps from finding a product to tracking the order' },
    { src: '/work/msc/pages.jpg', caption: 'More pages: About, Careers, Job application, Blog, Contact and Privacy policy' },
  ],
  outcome: {
    title: 'What I delivered',
    items: [
      { title: 'Mid-fi to hi-fi', body: 'A wireframe stage the team could agree on, then a polished final design.' },
      { title: 'Nine pages', body: 'Home, About, Careers, Job application, Blog, Blog post, Contact, Privacy and Cookie policy.' },
      { title: 'Live today', body: 'The website is live and helping pharmacies across Nigeria get started with MSC.' },
    ],
  },
  conclusion:
    'The MSC website turns a new way of buying medicines into something a pharmacy owner can understand and trust in a few seconds, from the first wireframe to the live site.',
})

PROJECTS.push({
  slug: 'market',
  name: 'Market',
  title: 'Trade. Predict. Win. All on Market.',
  category: 'Concept · Fintech',
  tags: ['Concept', 'Fintech', 'Crypto Trading', 'Mobile'],
  summary:
    'An unreleased crypto super-app: portfolio, spot and perps trading, memecoins, predictions, games and a social square, behind one bottom dock.',
  lede:
    'Market brings everything a crypto trader does into one app: a portfolio wallet, spot and perpetual trading, memecoins, prediction markets, games, and Square, the social layer. The design challenge was making all of it feel simple, and making risk impossible to miss.',
  cover: '/work/market/poster.jpg',
  coverVideo: '/work/market/market-motion.mp4',
  coverPortrait: true,
  notice:
    'Unreleased concept. This case study explains the thinking behind the design. The assumptions below are hypotheses to test, not research findings.',
  meta: [
    { label: 'My role', value: 'Design Lead · Ark by Tsion' },
    { label: 'Status', value: 'Concept · Unreleased' },
    { label: 'Platform', value: 'Mobile app' },
    { label: 'Tools', value: 'Figma' },
  ],
  story: {
    label: 'The idea',
    title: 'One app for everything a trader does',
    body: [
      'Crypto traders juggle a wallet, an exchange, a separate app for memecoins, another for predictions, and group chats to talk about it all. Every switch costs time and context.',
      'Market puts these into four places behind one floating dock: Portfolio, Market, Square and Arkade. You move between holding, trading, talking and playing without leaving the app.',
    ],
  },
  problem: {
    title: 'Powerful products, scary for beginners',
    body: [
      'Perpetual futures let people trade with leverage, so small price moves turn into big gains or big losses. Many new traders use leverage without understanding how close they are to being liquidated.',
      'Most trading apps are built for experts: dense screens, jargon, and risk details buried below the buy button.',
    ],
  },
  solution: {
    title: 'Simple on the surface, honest about risk',
    body: [
      'A short onboarding explains perps in plain words (“trade price movements without owning the asset”) before anyone opens a position, with a clear Skip for people who already know.',
      'The trade screen keeps one task per card: pair, price, quantity, leverage, then a summary that shows the estimated liquidation price in red right above the Long and Short buttons.',
    ],
  },
  insights: {
    label: 'Hypotheses',
    title: 'What the design is betting on',
    sub: 'These are the assumptions behind the design. None of them has been tested with users yet.',
    items: [
      {
        title: 'Teach before you trade',
        body: 'We believe a three-screen explainer before the first perp trade will reduce confused, high-leverage first trades.',
      },
      {
        title: 'Risk where the decision is',
        body: 'We believe showing liquidation price and fees directly above Long/Short will lead to more cautious leverage than hiding them in a details screen.',
      },
      {
        title: 'One dock, four worlds',
        body: 'We believe a single floating dock (Portfolio, Market, Square, Arkade) will make a large product feel small enough to explore.',
      },
    ],
  },
  comparison: {
    title: 'What already exists',
    sub: 'A desk review of the closest products, from public sources.',
    columns: ['Product', 'What it does well', 'Where it falls short', 'What Market takes from it'],
    rows: [
      [
        'Binance',
        'Deep perpetual futures, with leverage up to 125x on BTC/USDT',
        'Built for experienced traders; a lot to learn before your first trade',
        'Leverage presets and a clear order summary',
      ],
      [
        'Polymarket',
        'Prediction markets where prices between $0 and $1 read as probabilities',
        'A separate app from where people hold and trade crypto',
        'Predictions as a tab, not a separate product',
      ],
      [
        'Base app',
        'An “everything app” that combines social, chat, payments and trading',
        'Broad and general; not focused on active traders',
        'Social and trading in one place, which Square brings',
      ],
    ],
    highlight: [
      'Market',
      'Portfolio, spot, perps, memecoins, predictions, games and social behind one dock',
      'Unproven: needs testing with real traders',
      'Plain-language onboarding and risk shown at the moment of decision',
    ],
  },
  processTitle: 'How the concept came together',
  processSub: 'From product structure to screens. Validating with real users is the next step.',
  galleryTitle: 'The screens',
  process: [
    { step: 'Structure', items: ['Four worlds: Portfolio, Market, Square, Arkade', 'One floating dock'] },
    { step: 'Review', items: ['Desk review of exchanges and apps', 'Leverage and risk patterns'] },
    { step: 'Onboarding', items: ['Introducing Perps', 'What are Perps?', 'Start trading in minutes'] },
    { step: 'Trading', items: ['Spot and Perps', 'Memecoins', 'Leverage presets'] },
    { step: 'Next: validate', items: ['User interviews', 'Prototype testing'] },
  ],
  gallery: [
    { src: '/work/market/onboarding.jpg', caption: 'Onboarding: Introducing Perps, What are Perps?, Start trading in minutes' },
    { src: '/work/market/trading.jpg', caption: 'Trading: Spot with chart, Perps with leverage, and trending Memecoins' },
    { src: '/work/market/home.jpg', caption: 'Portfolio dashboard, home feed, Arkade games and Manage tokens' },
  ],
  outcome: {
    title: 'What I’d test and revisit next',
    items: [
      { title: 'Talk to 8–10 traders', body: 'From first-timers to daily traders: what makes them trust an app with their money?' },
      { title: 'Test the perps onboarding', body: 'After the three screens, can a new user explain what liquidation means?' },
      { title: 'Safer leverage defaults', body: 'Test starting the slider at 2x instead of 10x, and adding a clear warning above 20x.' },
      { title: 'Review nudges', body: 'Lines like “best time to increase your position” push people to trade more. I’d test calmer, more neutral copy.' },
    ],
  },
  conclusion:
    'Market is a bet that a powerful trading app can still feel calm and clear. The structure and screens are ready; the next step is testing them with real traders, starting with how well they understand the risk.',
})

PROJECTS.push({
  slug: 'square',
  name: 'Square',
  title: 'Every market needs a square',
  category: 'Concept · Social',
  tags: ['Concept', 'Social', 'Mobile & Web', 'Live Audio'],
  summary:
    'An unreleased social space that sits next to a trading market: live talk rooms, lasting communities and a way to meet people, not just scroll content.',
  lede:
    'Square is the social layer of a trading ecosystem. A feed is something you scroll; a square is somewhere you show up. It brings live talk, lasting communities and people discovery into one place, right beside the market.',
  cover: '/work/square/poster.jpg',
  coverVideo: '/work/square/square-motion.mp4',
  notice:
    'Unreleased concept. This case study explains the thinking behind the design. The assumptions below are hypotheses to test, not research findings.',
  meta: [
    { label: 'My role', value: 'Design Lead · Ark by Tsion' },
    { label: 'Status', value: 'Concept · Unreleased' },
    { label: 'Platform', value: 'Mobile app and web' },
    { label: 'Tools', value: 'Figma' },
  ],
  story: {
    label: 'The idea',
    title: 'A feed is something you scroll. A square is somewhere you show up.',
    body: [
      'Traders already gather to talk: in group chats, live audio rooms and community servers scattered across different apps. The conversation happens far away from where the trading happens.',
      'Square is built on one idea: every market needs a square. A place right next to the market where people meet, talk live, and stay connected after the conversation ends.',
    ],
  },
  problem: {
    title: 'The talk lives everywhere except next to the market',
    body: [
      'People who trade want to hear what others think, follow people they trust and share their wins. Today that means jumping between a trading app, a chat app, a live audio app and a social feed.',
      'Live rooms end and the energy disappears. Feeds fill up with content from strangers. Neither helps you build a circle of people you actually know.',
    ],
  },
  solution: {
    title: 'Three spaces, one square',
    body: [
      'Gistrooms for live talk: listen in, or hop on stage. Houses for communities that stay after the gist ends. Pals for meeting people around you, because “For You” should mean people, not more content.',
      'Everything sits beside the market: posts can carry a trade, rooms can be about a market, and the same account works across the ecosystem.',
    ],
  },
  insights: {
    label: 'Hypotheses',
    title: 'What the design is betting on',
    sub: 'These are the assumptions behind the design. None of them has been tested with users yet.',
    items: [
      {
        title: 'Live talk needs a place to land',
        body: 'We believe people will come back more often if a live room leads into a lasting House, instead of ending when the host leaves.',
      },
      {
        title: 'People over content',
        body: 'We believe a swipeable “Make some friends” deck, filtered by location, will grow real circles faster than a content-first “For You” feed.',
      },
      {
        title: 'Closer to the trade, more to talk about',
        body: 'We believe sharing a trade straight into a post will start more conversations than screenshots pasted into another app.',
      },
    ],
  },
  comparison: {
    title: 'Where people gather today',
    sub: 'A desk review of the closest products, from public sources, to see what works and what Square should do differently.',
    columns: ['Product', 'What it does well', 'Where it falls short', 'What Square takes from it'],
    rows: [
      [
        'Stocktwits',
        'A social network built for investors and traders, with ticker streams and interest-based communities',
        'Text-first and ticker-focused; little live conversation',
        'Posts tied to markets, like sharing a trade',
      ],
      [
        'X Spaces',
        'Live audio inside X: hosts, co-hosts and speakers on stage, unlimited listeners, recordings',
        'Rooms sit inside a general-purpose feed, far from where people trade',
        'The stage format: listen, or request to speak',
      ],
      [
        'Discord',
        'Home to many crypto trading communities, with channels for news, analysis and signals',
        'A separate app to set up and moderate; quality varies and scams are a risk',
        'Persistent communities, which became Houses',
      ],
      [
        'Clubhouse',
        'Popularised drop-in live audio rooms',
        'Engagement fell after the pandemic; in 2023 it pivoted toward group chats with friends',
        'Live alone doesn’t keep people, so pair rooms with Houses and Pals',
      ],
    ],
    highlight: [
      'Square',
      'Live rooms, lasting Houses and people discovery in one place',
      'Unproven: needs testing with real traders',
      'All three pillars, right next to the market',
    ],
  },
  processTitle: 'How the concept came together',
  processSub: 'From a one-line idea to designed screens. Validating with real users is the next step.',
  galleryTitle: 'The screens',
  process: [
    { step: 'Frame', items: ['Positioning: “Every market needs a square”', 'Three pillars'] },
    { step: 'Review', items: ['Desk review of competitors', 'Patterns worth keeping'] },
    { step: 'Design', items: ['Mobile app screens', 'Desktop web layout'] },
    { step: 'Bring it to life', items: ['Motion walkthrough', 'Launch visuals'] },
    { step: 'Next: validate', items: ['User interviews', 'Prototype testing'] },
  ],
  gallery: [
    { src: '/work/square/mobile-screens.jpg', caption: 'Mobile: home, live Gistrooms, Make some friends, and Explore Houses' },
    { src: '/work/square/desktop-home.jpg', caption: 'Web: home with stories, topic tabs, suggested Gistrooms and the friends deck' },
    { src: '/work/square/desktop-pals.jpg', caption: 'Web: Make some friends, filtered by location' },
  ],
  outcome: {
    title: 'What I’d test next',
    items: [
      { title: 'Talk to 8–10 traders', body: 'Where do they talk about trades today, and what makes them come back to a community?' },
      { title: 'Test the friends deck', body: 'Do people understand swiping to connect, and does location matter as much as we think?' },
      { title: 'Rooms to Houses', body: 'After a live Gistroom, do listeners join the House? That one number tests the core bet.' },
      { title: 'Usability of the stage', body: 'Can a first-time user find a live room, join and ask to speak in under a minute?' },
    ],
  },
  conclusion:
    'Square is a bet that the people around a market matter as much as the market itself. The design is ready; the next step is putting it in front of real traders and letting what they say shape version two.',
})

// Designs with motion come first: they are what interviewers see first.
PROJECTS.push({
  slug: 'wsss',
  name: 'WSSS',
  title: 'A study-abroad portal, from university match to offer letter',
  category: 'Ed Tech · Web App',
  tags: ['Ed Tech', 'Web App', 'Dashboard', 'Matching'],
  summary:
    'A student portal that matches you with universities through a short psychometric test, then lets you apply, upload documents and track every application in one place.',
  lede:
    'Applying to study abroad means juggling dozens of university sites, agents, emails and spreadsheets. WSSS brings it into one portal: take a short test, get matched with universities that fit you, apply, and follow each application from submission to offer.',
  cover: '/work/wsss/wsss-landing-poster.jpg',
  coverVideo: '/work/wsss/wsss-landing-motion.mp4',
  meta: [
    { label: 'My role', value: 'Product Designer' },
    { label: 'Product', value: 'WSSS student portal' },
    { label: 'Scope', value: 'Website, web app · 90+ screens' },
    { label: 'Tools', value: 'Figma' },
  ],
  story: {
    label: 'The brief',
    title: 'One portal instead of fifty tabs',
    body: [
      'Students applying abroad usually start with a guess: a country they have heard of, a school a friend went to. Then come the application forms, test scores, transcripts, fees and long silences while they wait for news.',
      'WSSS wanted a single portal that takes the guesswork out of choosing a school and keeps students informed at every step, with access to 1,500+ partner universities.',
    ],
  },
  problem: {
    title: 'Where students get lost',
    body: [
      'Choosing: students did not know which schools fit their grades, budget and goals, so they applied widely and hoped.',
      'Waiting: once an application was sent, there was no clear view of fees, documents or decisions, so students chased advisors for updates.',
    ],
  },
  solution: {
    title: 'Match first, then track everything',
    body: [
      'A short psychometric test asks what students enjoy and what they are good at, then returns suggested matches with the facts that matter up front: ranking, location, tuition, scholarships, deadline and entry requirements.',
      'After applying, one Applications & Offers table shows every school with its fee status and decision status, so students always know what is paid, what is pending and where an offer has arrived.',
    ],
  },
  insights: {
    label: 'Key decisions',
    title: 'What shaped the design',
    sub: 'The choices that turn a stressful process into a clear set of next steps.',
    items: [
      {
        title: 'Next steps, always visible',
        body: 'The dashboard opens with “Next steps”, a profile-completion ring and a named advisor, so a new student always knows what to do next and who to ask.',
      },
      {
        title: 'Facts on the card',
        body: 'Each match card shows tuition per year, scholarship availability, deadline and IELTS or GPA requirements, so students can compare schools without opening each one.',
      },
      {
        title: 'Two statuses, not one',
        body: 'Fee status (Paid, Unpaid, Waived) and decision status (In process, Approved, Offer received) sit side by side, separating what the student must do from what the school is doing.',
      },
    ],
  },
  processTitle: 'The student journey',
  processSub: 'From the landing page to an offer letter, in five steps.',
  galleryTitle: 'The designs',
  process: [
    { step: 'Register', items: ['Sign up and verify email', 'Create your profile'] },
    { step: 'Get matched', items: ['Psychometric test', 'Suggested universities'] },
    { step: 'Apply', items: ['Upload transcripts and scores', 'Pay the application fee'] },
    { step: 'Track', items: ['Fee and decision status', 'Notifications'] },
    { step: 'Depart', items: ['Visa support', 'Pre-departure help'] },
  ],
  gallery: [
    { video: '/work/wsss/wsss-motion.mp4', poster: '/work/wsss/wsss-poster.jpg', caption: 'The student portal in motion: dashboard, psychometric test, matches and application tracking' },
    { src: '/work/wsss/landing-full.jpg', tall: true, caption: 'The full landing page (scroll inside the frame)' },
    { src: '/work/wsss/dashboard.jpg', caption: 'Dashboard: next steps, profile progress, suggested programmes, advisor and events' },
    { src: '/work/wsss/test-flow.jpg', caption: 'Psychometric test to suggested matches, with the deciding facts on each card' },
    { src: '/work/wsss/applications.jpg', caption: 'Applications & Offers: fee status and decision status for every school' },
  ],
  outcome: {
    title: 'What I delivered',
    items: [
      { title: '90+ screens', body: 'A full marketing landing page, sign-up and recovery, psychometric test, matches, school pages, applications, documents, profile and payments.' },
      { title: 'One journey', body: 'A connected flow from first visit to offer letter, with the same status language everywhere.' },
      { title: 'Ready to build', body: 'Reusable cards, tables, status chips and form patterns across the student portal and a partner portal.' },
    ],
  },
  conclusion:
    'WSSS turns studying abroad from a pile of tabs and unanswered emails into one portal: find schools that fit, apply with confidence and always know where you stand.',
})

PROJECTS.push({
  slug: 'real-estate',
  name: 'Real Estate App',
  title: 'Your trusted guide in real estate',
  category: 'Concept · PropTech',
  tags: ['Concept', 'Real Estate', 'Mobile App', 'UI Design'],
  summary:
    'A mobile app for finding a home: browse listings with the key facts up front, contact the agent in one tap, and book a viewing from the property page.',
  lede:
    'A calm, premium way to search for property. Every listing shows price, location and the specs that matter on the card, verified homes are one filter away, and each screen leads to one clear next step.',
  cover: '/work/realestate/poster.jpg',
  coverVideo: '/work/realestate/realestate-motion.mp4',
  notice:
    'Concept design. This page walks through the design decisions; the screens have not been tested with users yet.',
  meta: [
    { label: 'My role', value: 'Product Designer' },
    { label: 'Status', value: 'Concept' },
    { label: 'Platform', value: 'iOS mobile app' },
    { label: 'Tools', value: 'Figma' },
  ],
  problem: {
    title: 'Too much scrolling, not enough facts',
    body: [
      'Searching for a home usually means opening listing after listing to find out how many bedrooms it has, whether it has parking, and whether it is still available.',
      'People also want to know a listing is real before they spend time on it, and to reach the agent without hunting for contact details.',
    ],
  },
  solution: {
    title: 'The facts on the card, one step at a time',
    body: [
      'Listing cards carry the photo, price, location and specs (beds, baths, parking) together, with a Contact button right on the card.',
      'The property page adds the full address, a four-tile spec grid and a short description, and ends with a single Book Now button.',
    ],
  },
  insights: {
    label: 'Key decisions',
    title: 'What shaped the design',
    sub: 'The choices behind the three core screens.',
    items: [
      {
        title: 'Compare without opening',
        body: 'Specs sit on every card as small chips, so people can compare homes while they scroll instead of opening each one.',
      },
      {
        title: 'Trust as a filter',
        body: 'Quick filters like “Ready to move” and “Verified” sit right under search, so trusted listings are one tap away.',
      },
      {
        title: 'One bright action',
        body: 'Lime green is saved for the one action that matters on each screen: Get Started, Contact and Book Now.',
      },
    ],
  },
  galleryTitle: 'The designs',
  gallery: [
    { video: '/work/realestate/realestate-motion.mp4', poster: '/work/realestate/poster.jpg', caption: 'The app in motion: onboarding, listings and property details' },
    { src: '/work/realestate/screens.jpg', caption: 'Onboarding, the listings feed with quick filters, and the property details page' },
  ],
  outcome: {
    title: 'What I delivered',
    items: [
      { title: 'Three core screens', body: 'Onboarding, a listings feed with search and filters, and a property details page with booking.' },
      { title: 'A visual system', body: 'Deep olive surfaces, rounded cards, real property photography and a single lime accent for actions.' },
      { title: 'Floating navigation', body: 'A round, floating tab bar for Home, Explore, Saved and Profile that stays out of the way of the photos.' },
    ],
  },
  conclusion:
    'This concept puts the facts people need on the first screen they see, so finding and booking a home takes a few taps instead of a long search.',
})

const ORDER = ['msc-website', 'market', 'square', 'real-estate', 'wsss', 'eco-hero', 'sapa-pay', 'one-two-way-ticketing', 'transgas']
PROJECTS.sort((a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug))

export const getProject = (slug) => PROJECTS.find((p) => p.slug === slug)
export const projectRoute = (slug) => `#/work/${slug}`
