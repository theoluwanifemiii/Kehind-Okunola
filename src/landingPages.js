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
]
