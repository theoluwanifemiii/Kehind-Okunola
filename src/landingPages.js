// Landing pages shown in the "Landing Pages" section on the home page.
// Each card plays its motion video; "See design decisions" opens the full page
// with short notes on why it was designed that way.

export const LANDING_PAGES = [
  {
    id: 'aid',
    name: 'AiD',
    label: 'Redesign · EdTech SaaS',
    goal: 'A results-management SaaS page redesigned to turn school admins into demo bookings.',
    video: '/work/landing/aid-motion.mp4',
    poster: '/work/landing/aid-poster.jpg',
    full: '/work/landing/aid-full.jpg',
    decisions: [
      {
        title: 'Show the product, not just the promise',
        body: 'The live results dashboard sits in the hero, so a school admin sees exactly what they get before reading a word more.',
      },
      {
        title: 'One clear next step',
        body: '“Book a Demo” is the strongest button on the page, with “Get Started Free” as a quieter second option for people not ready to talk.',
      },
      {
        title: 'Trust right under the buttons',
        body: '“Made with teachers, for teachers” and star-rated quotes sit next to the call to action, where doubt is highest.',
      },
    ],
  },
  {
    id: 'greyfoods',
    name: 'GreyFoods',
    label: 'Unreleased · Food delivery',
    goal: 'A food-ordering page that explains the app in three steps and drives app downloads.',
    video: '/work/landing/greyfoods-motion.mp4',
    poster: '/work/landing/greyfoods-poster.jpg',
    full: '/work/landing/greyfoods-full.jpg',
    decisions: [
      {
        title: 'Explain the app in three steps',
        body: '“How it works” walks through sign up, find a meal and pay, each next to the real app screen, so there are no surprises after download.',
      },
      {
        title: 'Speak the customer’s language',
        body: 'Pidgin lines like “Find your favourites as e dey hot” and “You don chop?” make the brand feel local and friendly.',
      },
      {
        title: 'Many chances to download',
        body: 'App store badges appear in the hero, the 20% offer and the closing section, so the next step is always one tap away.',
      },
    ],
  },
  {
    id: 'wsss',
    name: 'WSSS',
    label: 'Ed Tech · Study abroad',
    goal: 'A study-abroad portal page that turns curious students into sign-ups by showing the whole journey up front.',
    video: '/work/wsss/wsss-landing-motion.mp4',
    poster: '/work/wsss/wsss-landing-poster.jpg',
    full: '/work/wsss/landing-full.jpg',
    decisions: [
      {
        title: 'Lead with the outcome',
        body: '“One Portal. Endless Opportunities.” and a beaming student with country flags sell the destination, not the paperwork.',
      },
      {
        title: 'Proof before the ask',
        body: 'A 95% success rate, 1,500+ partner universities and a wall of university logos build trust before students are asked to apply.',
      },
      {
        title: 'The whole journey in six steps',
        body: '“How WSSS works” lays out register, match, upload, submit, track and visa support, so nothing after sign-up feels like a surprise.',
      },
    ],
  },
  {
    id: 'appglobal',
    name: 'AppGlobal',
    label: 'Fintech · Business payments',
    goal: 'A payments page that speaks to individuals and businesses at once, and turns both into sign-ups.',
    video: '/work/landing/appglobal-motion.mp4',
    poster: '/work/landing/appglobal-poster.jpg',
    full: '/work/landing/appglobal-full.jpg',
    decisions: [
      {
        title: 'Business and Personal in one switch',
        body: 'A toggle in the navigation lets each visitor pick their path first, so one page serves both audiences without mixing their messages.',
      },
      {
        title: 'Licences before features',
        body: 'Central Bank of Nigeria, PCI DSS and ISO 9001 badges sit right under the hero, answering “is my money safe?” before anything else.',
      },
      {
        title: 'Every fee on the page',
        body: 'Transparent Pricing lists POS, virtual account and transfer fees with their caps, so businesses can work out costs without talking to sales.',
      },
    ],
  },
  {
    id: 'shanono',
    name: 'Shanono',
    label: 'Fintech · Cross-border banking',
    goal: 'A digital bank page that makes cross-border payments feel simple and safe enough to download the app.',
    video: '/work/landing/shanono-motion.mp4',
    poster: '/work/landing/shanono-poster.jpg',
    full: '/work/landing/shanono-full.jpg',
    decisions: [
      {
        title: 'Name the pain, then the fix',
        body: 'Each section sets a list of familiar problems (hidden costs, delays, fraud) against the app screen that solves them, with a clear “VS” between.',
      },
      {
        title: 'Trust on a loop',
        body: 'A scrolling “Licensed by the CBN and insured by the NDIC” ticker and partner logos like Cowrywise and Bankly keep trust visible from the first second.',
      },
      {
        title: 'Real money in the visuals',
        body: 'Transfer cards show real amounts, fees and conversions (₦2,000 sent, ₦20 converted), so visitors see exactly what using it looks like.',
      },
    ],
  },
]
