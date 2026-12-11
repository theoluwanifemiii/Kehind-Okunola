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
// Example shape: { quote: '…', name: 'Full Name', role: 'Founder', company: 'Company' }
export const TESTIMONIALS = []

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
export const BOOKING_URL = ''

// Paste a Spotify playlist link or ID here to show the music player.
// e.g. 'https://open.spotify.com/playlist/37i9dQZF1DXcBWIGoYBM5M'
export const SPOTIFY_PLAYLIST = ''
