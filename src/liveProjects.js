// Products Kehinde designed that are live today. Shown in the "Live Projects"
// section on the home page. To add one, add an entry here and put a screenshot
// (about 1600×1000, or 800×500) in /public/live.
//
// `role` is optional: leave it out and the card shows no role line.

export const LIVE_PROJECTS = [
  {
    name: 'Medicare Supply Chain (MSC)',
    url: 'https://offsite.msc.store/',
    image: '/live/msc.jpg',
    category: 'Health Tech',
    description: 'A digital procurement platform where pharmacies across Nigeria order medicines from verified suppliers.',
    role: 'Design Lead',
  },
  {
    name: 'MSC Merchant Portal',
    url: 'https://msc.store/tcenter/#/',
    image: '/live/msc-tcenter.jpg',
    category: 'Health Tech · B2B marketplace',
    description: 'Where suppliers, distributors and manufacturers sign up to sell to verified pharmacies, with a clear five-step onboarding.',
    role: 'Design Lead',
  },
  {
    name: 'MSC Distributor Management Centre',
    url: 'https://msc.store/bcenter/#/login?redirect=/',
    image: '/live/msc-bcenter.jpg',
    category: 'Health Tech · Dashboard',
    description: 'The dashboard distributors use to manage pharmaceutical inventory, track orders and monitor their network in real time.',
    role: 'Design Lead',
  },
  {
    name: 'Finarium',
    url: 'https://thefinarium.com/',
    image: '/live/finarium.jpg',
    category: 'Fintech · Embedded finance',
    description: 'Lets businesses offer their customers banking, payments, lending and financial services, built right into their product.',
    role: 'Design Lead',
  },
  {
    name: 'Famly Cooperative',
    url: 'https://famlycooperative.com/',
    image: '/live/famly.jpg',
    category: 'Fintech · Savings',
    description: 'A digital cooperative that helps people save, invest and access interest-free funding, together.',
    role: 'Design Lead',
  },
  {
    name: 'Firmly',
    url: 'https://getfirmly.com/',
    image: '/live/firmly.jpg',
    category: 'Legal Tech · SaaS',
    description: 'Brings law firms, legal professionals and everyday people into one secure digital workspace.',
    role: 'Lead Product Designer',
  },
  {
    name: 'TheGoldScarf',
    url: 'https://www.thegoldscarf.com/',
    image: '/live/goldscarf.jpg',
    category: 'E-commerce · Fashion',
    description: 'A marketplace for designer fashion from independent brands across Africa and beyond, shipped to the UK, US, Nigeria and Europe.',
    role: 'Design Lead',
  },
  {
    name: 'Expatray',
    url: 'https://expatray.com/en',
    image: '/live/expatray.jpg',
    category: 'Marketplace · Services',
    description: 'Connects expats, travellers and locals with verified service providers for beauty, repairs, wellness, tutoring and more.',
    role: 'Design Lead',
  },
  {
    name: 'MyGreenwallet',
    url: 'https://www.mygreenwallet.io/',
    image: '/live/greenwallet.jpg',
    category: 'Fintech · Payments',
    description: 'Send money from Nigeria to over 50 countries, use virtual cards, receive global payments and manage FX in one app.',
    role: 'Product Designer',
  },
]

export const displayDomain = (url) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/.*$/, '')
