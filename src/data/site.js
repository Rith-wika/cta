export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', children: [
    { label: 'Vision & Mission', to: '/vision-mission' },
    { label: 'Goals', to: '/goals' } ] },
  { label: 'Leadership', children: [
    { label: 'Executive Committee', to: '/executive-committee' },
    { label: 'Advisory Board', to: '/advisory-board' },
    { label: 'Board of Trustees', to: '/board-of-trustees' },
    { label: 'Past Presidents', to: '/past-presidents' } ] },
  { label: 'Membership', children: [
    { label: 'Member Benefits', to: '/member-benefits' },
    { label: 'Become a Member', to: '/become-a-member' } ] },
  { label: 'Sponsors', to: '/sponsors' },
  { label: 'Events', to: '/events' },
  { label: 'Donate', children: [{ label: 'Donate Now', to: '/donate' }] },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact us', to: '/contact' },
]

export const social = {
  facebook: 'https://www.facebook.com/ctaohio/',
  twitter: 'https://twitter.com/ctaohio',
  youtube: 'https://www.youtube.com/channel/UCMLZaWJoDZ2j96JUZMjyxaQ',
}
export const smugmug = 'https://ctaohio.smugmug.com/'

export const mainSlides = ['image-1.jpg', 'Bathukamma_image.jpg'] // live site's 3rd slide (telanganam_.JPG) 404s
export const diamond = ['19012020142646CTAlogo.png']
export const platinum = ['02032026222919isoft.jpg','19012020122511Mar.2019.png','01022023144938Screenshot1944-11-12at2.48.18PM.png','02032026223429hbk.jpg','02032026223610sf.jpg','02032026223817pp.jpg','08032026093307ry.jpg']
export const gold = ['18032019203843dublinMetro.png','080220190746579f20ef8f-fe85-4afe-affb-106659ca8906.JPG','08032026095729sc.jpg','08032026100517ram.jpg','08032026100008crics.jpg','08032026100123mbc.jpg','08032026100331mins.jpg','08032026100433spaes.jpg']

export const presidents = [
  { name: 'Madhunika Thatiparthy', img: '/img/Madhunika.jpeg' },
  { name: 'Pranitha Aileni', img: '/img/Pranitha.jpeg', alt: 'Pranitha Reddy' },
]

export const events = [
  {
    slug: 'pickleball-2026', title: 'CTA Pickle Ball 2026', img: '/events/21092026075737WhatsAppImage2026-09-20at6.48.36PM.jpeg',
    short: 'The never-ending entertainment & sports programs from CTA are back! We’re excited to bring you the *CTA 2026 Pickleball Tournament *for our beloved Columbus community! Are you ready to play? Don’t wait—register now and secure your spot',
    paras: ['The never-ending entertainment & sports programs from CTA are back! We’re excited to bring you the *CTA 2026 Pickleball Tournament *for our beloved Columbus community! Are you ready to play? Don’t wait—register now and secure your spot! Let’s make it another amazing CTA event!'],
    date: 'Sep 26 2026', dateLong: 'September 26, 2026', time: '9:00 AM',
    location: 'NewGen Racquet Club, 6853 Green Meadows Dr, Lewis Center, OH 43035',
    regUrl: 'https://www.zeffy.com/en-US/ticketing/pickleball-tournament-58',
  },
  {
    slug: 'bathukamma-sambaralu-2026', title: 'CTA BATHUKAMMA SAMBARALU 2026', img: '/events/24092026130134WhatsAppImage2026-09-21at3.02.45PM.jpeg',
    short: 'Get ready to celebrate the vibrant festival of flowers “Saddula Bathukamma” with family, friends, joy, music and our beautiful Telangana traditions! EVENT HIGHLIGHTS Jammi Pooja Prizes for Best Bathukamma DJ & Music Kolatam Vendor Stalls Food Available for Purchase',
    paras: ['Get ready to celebrate the vibrant festival of flowers “Saddula Bathukamma” with family, friends, joy, music and our beautiful Telangana traditions!'],
    highlights: ['Jammi Pooja', 'Prizes for Best Bathukamma', 'DJ & Music', 'Kolatam', 'Vendor Stalls', 'Food Available for Purchase'],
    after: 'May this beautiful festival of flowers bring health, happiness, prosperity and togetherness into your lives! Let’s come together as a community and celebrate Saddula Bathukamma with vibrant colors, traditional attire, music and cherished memories.',
    date: 'Oct 17 2026', dateLong: 'Saturday, October 17, 2026', time: '1:00 PM – 5:00 PM',
    location: 'Olentangy Berlin Middle School 2500 Piatt Road, Delaware, OH 43015',
    regUrl: '',
  },
]

export const vision = {
  vision: 'To help restore and build the identity, pride & self-respect of Telanganites and to be a part of developed, prosperous & vibrant Telangana region.',
  mission: 'To provide a platform for all the like-minded, passionate & sympathetic people who understand and share the culture, heritage and values of Telangana, to participate in its socio-economic development.',
}

export const goals = [
  'Preserve, maintain and carry forward the cultural heritage of Columbus Telangana Community.',
  'Build a common platform for the CTA community',
  'Assist and propagate cultural, literary, educational, social, and economic and community affairs of the people of Telangana Community.',
  'Encourage and facilitate to follow the Telangana customs, traditions and values.',
  'Foster friendship and understanding among Telangana’s and promote unity among the community.',
  'Organize, encourage the charity events and programs for the benefit of the people in general and community in particular.',
  'Initiate, promote and maintain unity, friendly, co-operative relations with other organizations in the Columbus and USA.',
  'To help the local Telangana community with immigration updates/advices.',
  'Co-ordinate, Initiate and Conduct Youth Program to know about culture, Art and etc.',
  'To conduct at least 2 Health Camps.',
]

export const benefits = {
  intro: [
    'When you become a member, you are part of a prestigious local Telangana organization that is razer focused at promoting and preserving our Telangana culture by infusing our culture with western lifestyle. We take our charity and service-oriented activities personal. It’s not just about writing a check and calling it a day – we do it with passion and commitment to mak a difference.',
    'Your membership will drive CTA (a non-profit organization) to organize more cultural events and celebrate our Telangana festivals by bringing our community together.',
    'Your CTA membership is a value-based membership as it pays for itself – below discounts from CTA and our sponsors will take care of the $50 membership fee:',
  ],
  groups: [
    { title: 'CTA Member Perks', items: ['Members get discounted tickets to CTA Signature and many other events', 'Members only workshops ( tennis , Badminton )', 'Members only education seminars', 'Eligible members will receive PVSA ( President Volunteer service award ) hours'] },
    { title: 'Discounts on Dental', items: ['Members are eligible to get free dental exam from our sponsors dental clinic at Graceland Dental', 'Members get 20% discount for Teeth Whitening at Vadhi Ohio Family Dental'] },
    { title: 'Discounts on Children Tuition', items: ['Members get discounts from Best Brains (offers sent through emails and WhatsApp groups)'] },
    { title: 'Realtor & Home Maintenance', items: ['Save on realtor commission when you Sell or Buy.'] },
    { title: 'Restaurants', note: 'The member discounts at these restaurants are valid for Dine-ins but may not be applicable for Buffet and Party orders.', items: ['Members get 10% off on dine-in and Carry-Out at Spice 9 Restaurant', 'Members get 5% off on dine-in and Carry-Out at Dawat Restaurant in Lewis Center', 'Members get 10% off at Rollz Rice for the first time'] },
    { title: 'Discounts at Grocery Stores', items: ['Members get 5% discount on an entire transaction at Patel Brothers', 'Members get 5% discount on an entire transaction at Indian Warehouse', 'Members get 5% discount on an entire transaction at Indian Grocers', 'Members get 5% discount on an entire transaction at Famous meat'] },
  ],
  outro: 'Also, as CTA is a nonprofit organization all donations to CTA should be eligible for tax benefit. So, don’t delay, act now as many more member discounts are on the way.',
}

export const memberTypes = [
  'Exclusive Memebership -$150', 'Regular Membership -$50', 'Individual Sponsor -$250', 'Past CTA President -$0',
  'Sponsor -$0', 'CTA Trustee -$0', 'CTA Advisory Board -$0',
]

export const contact = {
  why: 'CTA will also actively work to help other people in US and across the globe, by undertaking local community services (within USA).',
  address: 'PO Box 903, Powell, OH - 43065',
  email: 'contact@ctaohio.org',
  phone: 'Front Desk: (614) 219-9044',
}

export const galleryImages = [
  '/img/image-1.jpg', '/img/Bathukamma_image.jpg', '/events/24092026130134WhatsAppImage2026-09-21at3.02.45PM.jpeg',
  '/events/21092026075737WhatsAppImage2026-09-20at6.48.36PM.jpeg', '/img/1.jpg', '/img/background.jpg',
]
