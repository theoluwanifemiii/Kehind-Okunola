// Content for the newer home sections: clients, how I lead, what I build,
// testimonials, FAQ, booking link and the music player.
// Edit the text here; the components in components/Extras.jsx read from it.

// Shown as a quiet row of names under the hero.
export const CLIENTS = [
  'Medicare Supply Chain',
  'Finarium',
  'Firmly',
  'Famly Cooperative',
  'Ark by Tsion',
  'TheGoldScarf',
  'Expatray',
  'MyGreenwallet',
]

// "How I lead design", four steps.
export const LEAD_STEPS = [
  {
    title: 'Set the direction',
    desc: 'Frame the problem with product and engineering, agree what success looks like, and turn it into a clear design brief before anyone opens Figma.',
  },
  {
    title: 'Learn from real users',
    desc: 'Interviews, usability tests and product data at each stage, so decisions trace back to people, not opinions.',
  },
  {
    title: 'Build the system',
    desc: 'Shared components, tokens and rules that keep every screen consistent and have made teams over 25% faster.',
  },
  {
    title: 'Ship with engineers',
    desc: 'Clean specs, regular design reviews and close pairing during the build, so what launches is what was designed.',
  },
]

// "I design and I build" cards.
export const BUILT = [
  {
    name: 'This portfolio',
    kind: 'Designed and built',
    desc: 'Designed in Figma and built by me with React, GSAP and Vite, then deployed on Vercel. The motion, interactions and layout are all part of the design.',
    stack: ['React', 'GSAP', 'Vite', 'Vercel'],
  },
  {
    name: 'Perfume e-commerce store',
    kind: 'In progress',
    desc: 'A full online store I designed and am building end to end: product catalogue, cart and checkout, with a real database behind it.',
    stack: ['Next.js', 'Supabase', 'Tailwind', 'Vercel'],
  },
]

// Real quotes only. The section stays hidden until at least one is added.
// Shape: { quote, name, role, company?, url? }
export const TESTIMONIALS = [
  {
    quote:
      'I’ve had the pleasure of working with Kehinde and consistently found him to be thoughtful, collaborative, and user-focused. He translated complex problems into intuitive, impactful designs, always welcomed feedback, and was a dependable partner throughout the product development process. I’d confidently recommend him to any product team.',
    name: 'Temitope Odiahi, MBA',
    role: 'Product Manager',
  },
  {
    quote:
      'I’ve had the chance to work with Kehinde on two separate product design projects, and taking ownership is second nature to him. Give him the brief, and you don’t have to second-guess: he’ll take it on and do real justice to your designs.',
    name: 'Joy Nkanu',
    role: 'Product Manager',
  },
  {
    quote:
      'Kehinde is a well-organised, composed and professional Product Designer. He has good foresight and an interest in adding critical value to the business. He likes solving business problems that relate to user experience and user interface, and his user research experience is top notch.',
    name: 'Gbenga Adeyemo (MCT, MVP)',
    role: 'Analytics Engineer, Power BI Expert',
  },
  {
    quote:
      'Need designs that speak to their users effortlessly? Then Kehinde is the person you need to speak to. He has a way of making designs pop off the page whilst still making them functional and intuitive.',
    name: 'Abdulwahab Olufolabomi Sanuth',
    role: 'Product Marketing Manager',
    url: 'https://www.linkedin.com/in/abdulwahab-olufolabomi-sanuth/',
  },
]

export const FAQS = [
  {
    q: 'Are you open to full-time roles?',
    a: 'Yes. I’m open to full-time, contract and freelance roles, remote or hybrid in Lagos. Send me the details and let’s talk.',
  },
  {
    q: 'Which time zone do you work in?',
    a: 'Lagos, West Africa Time (UTC+1). That is the same as Central European Time for most of the year, and overlaps with US Eastern mornings.',
  },
  {
    q: 'Do you work with teams outside Nigeria?',
    a: 'Yes. I’ve shipped products for teams in Nigeria, the UK, the USA and Australia, with regular check-ins and async updates so work keeps moving.',
  },
  {
    q: 'How do you work with developers?',
    a: 'Closely. I hand off organised Figma files with components, specs and prototypes, stay in the build, and can read and write React and Tailwind myself.',
  },
  {
    q: 'What kind of products do you work on best?',
    a: 'Complex, regulated products where clarity matters: fintech, payments, health tech, marketplaces and SaaS dashboards.',
  },
]

// Paste a Cal.com or Calendly link here to show a "Book a 30-min call" button.
export const BOOKING_URL = 'https://calendly.com/kehdedaniel/new-meeting'

// Songs for the "What I design to" music card. Played through Spotify, but only
// our own card shows (logo, song, play/pause, stop, next). Leave empty to hide it.
// uri: right-click a song in Spotify > Share > Copy Song Link, then use
// 'spotify:track:' + the ID from that link. startAt (seconds) is optional.
export const MUSIC_TRACKS = [
  { uri: 'spotify:track:638ugZrEcMO0xhh055CDqx', title: 'Let It Be', artist: 'Music Travel Love', startAt: 13 },
  { uri: 'spotify:track:3CRtbOoAP82y0VbPO5j1ft', title: 'Too Sad To Cry', artist: 'Sasha Alex Sloan' },
  { uri: 'spotify:track:0u2P5u6lvoDfwTYjAADbn4', title: 'lovely', artist: 'Billie Eilish, Khalid' },
  { uri: 'spotify:track:70RnJj7bJB7WrnPg1IiMqU', title: 'Like You', artist: 'Tatiana Manaois' },
]
