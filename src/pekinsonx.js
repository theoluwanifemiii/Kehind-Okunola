// Pekinson X: the tech academy Kehinde founded in 2021. Shown on the home page
// ("Beyond design") and on its own page at #/pekinson-x.

export const PKX_ROUTE = '#/pekinson-x'

export const PKX_PARTNER_MAIL =
  'mailto:kehdedaniel@gmail.com?subject=' +
  encodeURIComponent('Training partnership with Pekinson X') +
  '&body=' +
  encodeURIComponent(
    'Hi Kehinde,\n\nWe would like to talk about a training programme.\n\nOrganisation:\nTrack(s) of interest:\nNumber of participants:\nLocation / format (physical, hybrid, remote):\nPreferred start date:\n\nThanks,'
  )

export const PKX_STATS = [
  { value: 5000, suffix: '+', label: 'Students trained', sub: 'Across cohorts, institutions and government programmes' },
  { value: 4, suffix: '', label: 'Government programmes', sub: '3 completed and 1 running now' },
  { value: 10, suffix: '+', label: 'Partner institutions', sub: 'In Nigeria, the UK, the USA and Canada' },
  { value: 2021, suffix: '', label: 'Founded', sub: 'Started in a small space in Barnawa, Kaduna', plain: true },
]

export const PKX_PROGRAMMES = [
  {
    name: 'NCDMB Digitalisation Initiative',
    client: 'NCDMB, through Harobed & Associates',
    when: '2026 · 12 months',
    status: 'Ongoing',
    body: 'Training Nigerian graduates in Microsoft Power Platform, AI Builder and Copilot Studio, with certification prep, for oil and gas and beyond.',
    tone: 'green',
  },
  {
    name: 'Tech4All Kaduna',
    client: 'Kaduna State Ministry of Business, Innovation & Technology, with Greysoft',
    when: 'Apr 2024 · 3 months',
    status: 'Completed',
    body: 'Digital skills for young people in Kaduna State: web development, data science and UI/UX.',
    tone: 'blue',
  },
  {
    name: 'Project T-Max',
    client: 'Federal Ministry of Education',
    when: 'Jan 2023 · 6 months',
    status: 'Completed',
    body: 'A country-wide youth digital skills programme. Pekinson X delivered the Kaduna State cohort.',
    tone: 'purple',
  },
  {
    name: 'Edo Innovates',
    client: 'Edo State Government, funded by GIZ',
    when: 'Dec 2022 · 2 months',
    status: 'Completed',
    body: 'Digital skills training for Edo Innovates beneficiaries.',
    tone: 'orange',
  },
]

export const PKX_OTHER = [
  'Click-on Kaduna Data Science Fellowship 3.0–5.0 (Gates Foundation-funded): Power BI and data analytics',
  'Arewa4Ladies Power BI Bootcamp: practical data training for 200+ women in Northern Nigeria',
  'WECAN African Initiative: training strategy and curricula for women and youth (2025)',
]

export const PKX_PARTNERS = [
  'HiiT Institute',
  'Utiva',
  'Univelcity',
  'Techavilly (USA)',
  'IT Career University (UK)',
  'Greysoft Technologies',
  'Click-on Kaduna',
  'BlackTech Academy (Canada)',
  '10Alytics (Canada)',
  'Greyhobb',
]

export const PKX_TRACKS = [
  { title: 'UI/UX & Product Design', body: 'Design thinking, user research, Figma, design systems and a portfolio to show for it.' },
  { title: 'Data Analytics', body: 'Excel, SQL, Python and Power BI, from raw data to dashboards that drive decisions.' },
  { title: 'AI & Low-Code', body: 'AI literacy, prompt engineering and Microsoft Power Platform for workflow automation.' },
  { title: 'Web Development', body: 'HTML, CSS, JavaScript and modern frameworks, through to deploying real sites.' },
  { title: 'DevOps, Cloud & Security', body: 'Linux, Docker, Kubernetes, AWS and Oracle Cloud, CI/CD and security basics.' },
  { title: 'Career Readiness', body: 'Portfolio reviews, mock interviews, freelancing and job-search support.' },
]

export const PKX_APPROACH = [
  { step: 'Learn', body: 'A structured curriculum from fundamentals to professional practice, taught by people who do the work.' },
  { step: 'Build', body: 'Real-world projects in every module, modelled on actual industry briefs.' },
  { step: 'Review', body: 'Live critiques, code reviews and weekly assessments, so feedback is constant.' },
  { step: 'Mentor', body: 'Every learner is paired with a mentor or group lead who tracks their progress.' },
  { step: 'Launch', body: 'A capstone, a certificate and career prep: portfolio reviews and mock interviews.' },
]

export const PKX_PHOTOS = [
  { src: '/pekinsonx/live-figma.jpg', caption: 'Reviewing a week-one assignment with a cohort' },
  { src: '/pekinsonx/ndi-launch.jpg', caption: 'Launch of the NCDMB Digitalisation Initiative in Kaduna' },
  { src: '/pekinsonx/ndi-class.jpg', caption: 'NDI trainees at the Kaduna training centre' },
  { src: '/pekinsonx/review.jpg', caption: 'One-on-one support during a hands-on practical' },
  { src: '/pekinsonx/cohort-1.jpg', caption: 'A facilitator-led discussion with participants' },
  { src: '/pekinsonx/practical.jpg', caption: 'Participants during a hands-on session' },
  { src: '/pekinsonx/ndi-lab.jpg', caption: 'A low-code lab session' },
]
