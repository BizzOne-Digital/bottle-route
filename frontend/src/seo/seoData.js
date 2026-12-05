// Single source of truth for SEO: used by the <Seo /> component in the browser
// and by scripts/prerender.mjs at build time. Keep this file free of imports.

export const SITE_URL = 'https://www.bottleroute.ca';
export const SITE_NAME = 'Bottle Route';
export const SITE_EMAIL = 'info@bottleroute.ca';
export const DEFAULT_OG_IMAGE = '/hero.png';
export const AREAS = ['Mississauga', 'Oakville', 'Milton', 'Etobicoke'];
export const DELIVERY_FEE = '5.99';
export const MEMBERSHIP_PRICE = '9.99';

// ---------- Shared FAQ answers ----------
const FAQ_ID = {
  q: 'Do I need ID for alcohol delivery?',
  a: 'Yes. The person receiving the order must be 19 or older and show valid government photo ID. If no one 19+ with valid ID is available, the alcohol cannot be handed over.',
};
const FAQ_FEE = (city) => ({
  q: `How much is alcohol delivery in ${city}?`,
  a: `Standard delivery is $${DELIVERY_FEE} per order. Members pay $${MEMBERSHIP_PRICE} a month for free delivery.`,
});
const FAQ_MIX = {
  q: 'Can I order snacks and mixers with my alcohol?',
  a: 'Yes. Mixers, soft drinks, ice, snacks and party supplies can be added to the same order and arrive together.',
};

// ---------- City & category landing pages ----------
export const LANDING_PAGES = {
  '/alcohol-delivery-mississauga': {
    type: 'city',
    city: 'Mississauga',
    areaName: 'Mississauga',
    title: 'Alcohol Delivery Mississauga | Beer, Wine & Liquor',
    description: 'Order beer, wine and liquor in Mississauga and get it delivered fast. $5.99 delivery or free with membership. 19+ ID at the door. Order or call now.',
    h1: 'Alcohol Delivery in Mississauga',
    eyebrow: 'Mississauga, ON',
    intro: 'Bottle Route delivers beer, wine, spirits, coolers and convenience items to homes, condos and offices across Mississauga. Whether you are hosting friends in Port Credit, running low before a game night in Meadowvale or planning a late dinner near City Centre, we bring your order to the door for a flat $5.99 delivery fee, or free with a $9.99/month membership. Every order is handed over only to an adult 19+ with valid government photo ID.',
    neighbourhoods: ['Port Credit', 'Streetsville', 'Meadowvale', 'Erin Mills', 'City Centre', 'Malton', 'Cooksville', 'Churchill Meadows'],
    localNote: 'Mississauga is our busiest area, from the Square One condo towers to quiet streets in Lorne Park. Condo buzzer codes and unit numbers in the order notes help our drivers get to you faster.',
    guide: { label: 'Late Night Alcohol Delivery in Mississauga', href: '/blog' },
    faqs: [
      FAQ_FEE('Mississauga'),
      FAQ_ID,
      { q: 'Do you deliver to condos in Mississauga City Centre?', a: 'Yes. Add your unit number and buzzer code in the order notes and have your ID ready when the driver calls up.' },
      { q: 'Which parts of Mississauga do you cover?', a: 'We deliver across Mississauga, including Port Credit, Streetsville, Meadowvale, Erin Mills, City Centre, Malton, Cooksville and Churchill Meadows.' },
      FAQ_MIX,
    ],
  },
  '/alcohol-delivery-oakville': {
    type: 'city',
    city: 'Oakville',
    areaName: 'Oakville',
    title: 'Alcohol Delivery Oakville | Same-Day | Bottle Route',
    description: 'Same-day beer, wine and spirits delivery in Oakville. $5.99 delivery or free with a $9.99/month membership. 19+ ID required. Order online or call.',
    h1: 'Alcohol Delivery in Oakville',
    eyebrow: 'Oakville, ON',
    intro: 'Need wine for a dinner party in Glen Abbey or a case of beer for the backyard in Bronte? Bottle Route offers same-day alcohol delivery across Oakville, bringing beer, wine, spirits and party supplies straight to your door. Delivery is a flat $5.99 per order, and members get free delivery for $9.99 a month. Our drivers check that the person receiving the order is 19 or older with valid government photo ID.',
    neighbourhoods: ['Bronte', 'Glen Abbey', 'Downtown Oakville', 'Joshua Creek', 'River Oaks', 'West Oak Trails', 'Clearview'],
    localNote: 'Oakville orders often come from family homes and summer backyard gatherings. For larger party orders, contact us ahead of time so we can make sure everything you need is in stock.',
    guide: { label: 'Same-Day Alcohol Delivery in Oakville', href: '/blog' },
    faqs: [
      FAQ_FEE('Oakville'),
      FAQ_ID,
      { q: 'Do you offer same-day alcohol delivery in Oakville?', a: 'Yes. Orders placed online or by phone are delivered the same day across Oakville.' },
      { q: 'Can I place a large party order in Oakville?', a: 'Yes. For bulk or party orders, call us or use the contact form so we can confirm stock and timing in advance.' },
      FAQ_MIX,
    ],
  },
  '/alcohol-delivery-milton': {
    type: 'city',
    city: 'Milton',
    areaName: 'Milton',
    title: 'Alcohol Delivery Milton | Beer, Wine & Liquor',
    description: 'Fast beer, wine and liquor delivery in Milton, ON. $5.99 delivery or free with membership, 19+ ID at delivery. Order online or call Bottle Route.',
    h1: 'Alcohol Delivery in Milton',
    eyebrow: 'Milton, ON',
    intro: 'Milton is growing fast, and getting to the store is not always convenient. Bottle Route delivers beer, wine, liquor, coolers and snacks to homes across Milton, from Old Milton to the newer streets in Hawthorne Village and Willmott. Pay a flat $5.99 delivery fee, or join our $9.99/month membership for free delivery on every order. Every delivery requires a 19+ adult with valid government photo ID.',
    neighbourhoods: ['Old Milton', 'Timberlea', 'Hawthorne Village', 'Willmott', 'Harrison', 'Ford', 'Beaty'],
    localNote: 'Many Milton neighbourhoods are new builds, so please double-check your full street address and unit number before you place your order.',
    guide: { label: 'Alcohol delivery guides', href: '/blog' },
    faqs: [
      FAQ_FEE('Milton'),
      FAQ_ID,
      { q: 'Do you deliver to new neighbourhoods in Milton?', a: 'Yes. We deliver across Milton, including Hawthorne Village, Willmott, Harrison and Ford. Enter your full address so the driver can find you.' },
      { q: 'What can I order for delivery in Milton?', a: 'Beer, wine, vodka, whisky, tequila, rum, gin, coolers, mixers, snacks and party supplies, all in one order.' },
      FAQ_MIX,
    ],
  },
  '/alcohol-delivery-etobicoke': {
    type: 'city',
    city: 'Etobicoke',
    areaName: 'Etobicoke, Toronto',
    title: 'Alcohol Delivery Etobicoke | Wine, Beer & Liquor',
    description: 'Wine, beer and liquor delivered to your door in Etobicoke. $5.99 delivery, free with membership, 19+ ID required. Order online or call Bottle Route.',
    h1: 'Alcohol Delivery in Etobicoke',
    eyebrow: 'Etobicoke, Toronto',
    intro: 'Bottle Route brings wine, beer, liquor and convenience items to Etobicoke, from lakeside condos in Mimico and Humber Bay to homes in Islington and The Kingsway. Pick a bottle of red for dinner, a case of beer for the game or mixers for a get-together, and we deliver it for a flat $5.99, or free with a $9.99/month membership. The person receiving the order must be 19+ with valid government photo ID.',
    neighbourhoods: ['Mimico', 'Humber Bay', 'Islington', 'The Kingsway', 'Long Branch', 'New Toronto', 'Rexdale'],
    localNote: 'Wine is one of the most popular orders in Etobicoke. Check our wine selection for reds, whites and sparkling options that pair well with dinner at home.',
    guide: { label: 'Wine Delivery in Etobicoke', href: '/blog' },
    faqs: [
      FAQ_FEE('Etobicoke'),
      FAQ_ID,
      { q: 'Do you deliver wine in Etobicoke?', a: 'Yes. Red, white and sparkling wine can be delivered across Etobicoke, along with beer, spirits and mixers.' },
      { q: 'Do you deliver to Humber Bay and Mimico condos?', a: 'Yes. Add your unit number and buzzer code in the order notes and have your ID ready at the door.' },
      FAQ_MIX,
    ],
  },
  '/beer-delivery': {
    type: 'category',
    category: 'beer',
    title: 'Beer Delivery Mississauga, Oakville & Milton',
    description: 'Cold beer delivered fast: cases, tall cans and coolers to Mississauga, Oakville, Milton and Etobicoke. $5.99 delivery, 19+ ID required. Order now.',
    h1: 'Beer Delivery',
    eyebrow: 'Cold Beer, Delivered',
    intro: 'From a six-pack for the game to cases for a backyard party, Bottle Route delivers beer and coolers across Mississauga, Oakville, Milton and Etobicoke. Choose lagers, IPAs, tall cans and ready-to-drink coolers, add snacks and ice to the same order, and pay a flat $5.99 delivery fee, or nothing with a $9.99/month membership. Valid government photo ID showing you are 19+ is required at the door.',
    highlights: ['Lagers and pilsners', 'IPAs and craft beer', 'Tall cans and cases', 'Coolers and seltzers', 'Ice, cups and snacks'],
    shopLink: '/shop?category=beer',
    faqs: [
      { q: 'How much does beer delivery cost?', a: `Standard delivery is $${DELIVERY_FEE} per order. Members pay $${MEMBERSHIP_PRICE} a month for free delivery.` },
      FAQ_ID,
      { q: 'Can I order cases of beer for a party?', a: 'Yes. For large party orders, contact us in advance so we can confirm stock and timing.' },
      { q: 'Where do you deliver beer?', a: 'We deliver beer across Mississauga, Oakville, Milton and Etobicoke.' },
    ],
  },
  '/wine-delivery': {
    type: 'category',
    category: 'wine',
    title: 'Wine Delivery Mississauga & Etobicoke | Bottle Route',
    description: 'Red, white and sparkling wine delivered across Mississauga, Etobicoke, Oakville and Milton. Perfect for dinners and date nights. 19+ ID required.',
    h1: 'Wine Delivery',
    eyebrow: 'Red, White & Sparkling',
    intro: 'Planning a dinner at home, a date night or a celebration? Bottle Route delivers red, white, rosé and sparkling wine across Mississauga, Etobicoke, Oakville and Milton. Add mixers, snacks or a second bottle to the same order and pay one flat $5.99 delivery fee, or get free delivery with a $9.99/month membership. Have your valid government photo ID ready: every delivery is 19+ only.',
    highlights: ['Red wine', 'White wine', 'Rosé', 'Sparkling and champagne', 'Gift-ready bottles'],
    shopLink: '/shop?category=wine',
    faqs: [
      { q: 'How much does wine delivery cost?', a: `Standard delivery is $${DELIVERY_FEE} per order. Members pay $${MEMBERSHIP_PRICE} a month for free delivery.` },
      FAQ_ID,
      { q: 'Do you deliver wine in Etobicoke?', a: 'Yes. We deliver wine across Etobicoke as well as Mississauga, Oakville and Milton.' },
      { q: 'Can I send wine as a gift?', a: 'Yes, as long as the person receiving it is 19 or older and can show valid government photo ID.' },
    ],
  },
  '/liquor-delivery': {
    type: 'category',
    category: 'whisky',
    title: 'Liquor Delivery Mississauga | Whisky, Vodka, Tequila',
    description: 'Whisky, vodka, tequila, rum, gin and brandy delivered in Mississauga, Oakville, Milton and Etobicoke. $5.99 delivery, 19+ ID at the door.',
    h1: 'Liquor and Spirits Delivery',
    eyebrow: 'Spirits, Delivered',
    intro: 'Bottle Route delivers whisky, vodka, tequila, rum, gin and brandy across Mississauga, Oakville, Milton and Etobicoke. Stock up on a favourite bottle, pick up something premium for a celebration, or grab mixers and ice for cocktails, all in one order. Delivery is a flat $5.99, or free with our $9.99/month membership. Every order is checked at the door: 19+ with valid government photo ID only.',
    highlights: ['Whisky and bourbon', 'Vodka', 'Tequila', 'Rum', 'Gin', 'Brandy and cognac'],
    shopLink: '/shop',
    shopLinks: [
      { label: 'Vodka', href: '/shop?category=vodka' },
      { label: 'Whisky', href: '/shop?category=whisky' },
      { label: 'Tequila', href: '/shop?category=tequila' },
      { label: 'Rum', href: '/shop?category=rum' },
      { label: 'Gin', href: '/shop?category=gin' },
      { label: 'Brandy', href: '/shop?category=brandy' },
    ],
    faqs: [
      { q: 'How much does liquor delivery cost?', a: `Standard delivery is $${DELIVERY_FEE} per order. Members pay $${MEMBERSHIP_PRICE} a month for free delivery.` },
      FAQ_ID,
      { q: 'What spirits can I order?', a: 'Whisky, vodka, tequila, rum, gin and brandy, plus mixers, ice and snacks in the same order.' },
      { q: 'Where do you deliver liquor?', a: 'We deliver across Mississauga, Oakville, Milton and Etobicoke.' },
    ],
  },
};

export const CITY_PAGES = Object.entries(LANDING_PAGES).filter(([, p]) => p.type === 'city').map(([path, p]) => ({ path, label: p.city }));
export const CATEGORY_PAGES = [
  { path: '/beer-delivery', label: 'Beer delivery' },
  { path: '/wine-delivery', label: 'Wine delivery' },
  { path: '/liquor-delivery', label: 'Liquor delivery' },
];

// ---------- General FAQ page ----------
export const GENERAL_FAQS = [
  FAQ_ID,
  { q: 'How much does delivery cost?', a: `Standard delivery is $${DELIVERY_FEE} per order. Members pay $${MEMBERSHIP_PRICE} a month for free delivery.` },
  { q: 'Which areas do you deliver to?', a: 'We deliver to Mississauga, Oakville, Milton and Etobicoke.' },
  { q: 'What happens if no one 19+ is home?', a: 'Alcohol can only be handed to an adult 19 or older with valid government photo ID. If no eligible adult is available, the alcohol cannot be left at the door.' },
  { q: 'What can I order?', a: 'Beer, wine, vodka, whisky, tequila, rum, gin, brandy, coolers, mixers, snacks and party supplies.' },
  { q: 'How does the membership work?', a: `The membership costs $${MEMBERSHIP_PRICE} a month and gives you free delivery on your orders. See the Pricing page for full details.` },
];

export const HOME_FAQS = [
  { q: 'Where does Bottle Route deliver?', a: 'We deliver alcohol and convenience items to Mississauga, Oakville, Milton and Etobicoke.' },
  { q: 'How much is delivery?', a: `Standard delivery is $${DELIVERY_FEE} per order, or free for members who pay $${MEMBERSHIP_PRICE} a month.` },
  FAQ_ID,
  FAQ_MIX,
];

// ---------- Per-route meta for existing pages ----------
export const PAGE_META = {
  '/': {
    title: 'Late Night Alcohol Delivery Mississauga | Bottle Route',
    description: 'Beer, wine, spirits and snacks delivered late night in Mississauga, Oakville, Milton and Etobicoke. $5.99 delivery, 19+ ID required. Order online now.',
    h1: 'After Hours Alcohol Delivery',
    body: 'Bottle Route delivers beer, wine, spirits, mixers and snacks to Mississauga, Oakville, Milton and Etobicoke. Standard delivery is $5.99, or free with a $9.99/month membership. 19+ valid government photo ID required at delivery.',
    faqs: HOME_FAQS,
  },
  '/about': {
    title: 'About Bottle Route | Local Alcohol Delivery Ontario',
    description: 'Bottle Route is a local alcohol and convenience delivery service for Mississauga, Oakville, Milton and Etobicoke. Fast, friendly and 19+ only.',
    h1: 'About Bottle Route',
    breadcrumb: 'About',
  },
  '/services': {
    title: 'Alcohol, Snacks & Convenience Delivery | Bottle Route',
    description: 'Alcohol, mixers, snacks and convenience items delivered together across Mississauga, Oakville, Milton and Etobicoke. Fast, local and 19+ only.',
    h1: 'Alcohol and Convenience Delivery',
    breadcrumb: 'Services',
  },
  '/pricing': {
    title: 'Alcohol Delivery Fees & Membership | Bottle Route',
    description: 'Standard delivery is $5.99 per order. Members pay $9.99 a month for free delivery. See delivery plans for Mississauga, Oakville, Milton and Etobicoke.',
    h1: 'Simple Delivery Pricing',
    breadcrumb: 'Pricing',
    faqs: [
      { q: 'How much is standard delivery?', a: `Standard delivery is $${DELIVERY_FEE} per order.` },
      { q: 'What does the membership include?', a: `For $${MEMBERSHIP_PRICE} a month, members get free delivery on their orders.` },
      { q: 'Which areas are covered?', a: 'Mississauga, Oakville, Milton and Etobicoke.' },
      FAQ_ID,
    ],
  },
  '/shop': {
    title: 'Shop Beer, Wine & Spirits Online | Bottle Route',
    description: 'Shop vodka, whisky, tequila, rum, beer, coolers, gin, wine and convenience items for delivery in Mississauga, Oakville, Milton and Etobicoke.',
    h1: 'Shop All Products',
    breadcrumb: 'Shop',
  },
  '/gallery': {
    title: 'Gallery: Drinks, Products & Deliveries | Bottle Route',
    description: 'Photos of our products and deliveries across Mississauga, Oakville, Milton and Etobicoke: whisky, vodka, tequila, party setups and more.',
    h1: 'Bottle Route Gallery',
    breadcrumb: 'Gallery',
  },
  '/contact': {
    title: 'Contact Bottle Route | Orders, Party & Bulk Orders',
    description: 'Call or email Bottle Route for orders, bulk and party orders, or business enquiries. Serving Mississauga, Oakville, Milton and Etobicoke.',
    h1: 'Contact Bottle Route',
    breadcrumb: 'Contact',
  },
  '/blog': {
    title: 'Drinks, Party & Delivery Guides | Bottle Route Blog',
    description: 'Local guides on alcohol delivery, wine pairing, party planning and late-night ordering in Mississauga, Oakville, Milton and Etobicoke.',
    h1: 'News and Guides',
    breadcrumb: 'Blog',
  },
  '/faq': {
    title: 'Alcohol Delivery FAQ: ID, Hours & Fees | Bottle Route',
    description: 'Answers about alcohol delivery in Ontario with Bottle Route: ID rules, delivery hours, fees, membership, areas and what happens if no one 19+ is home.',
    h1: 'Alcohol Delivery Questions and Answers',
    breadcrumb: 'FAQ',
    faqs: GENERAL_FAQS,
  },
};

for (const [path, p] of Object.entries(LANDING_PAGES)) {
  PAGE_META[path] = {
    title: p.title,
    description: p.description,
    h1: p.h1,
    body: p.intro,
    breadcrumb: p.h1,
    faqs: p.faqs,
    service: { name: p.h1, areaName: p.areaName },
  };
}

// ---------- JSON-LD builders ----------
const abs = (path) => `${SITE_URL}${path === '/' ? '/' : path}`;

export function businessSchema(phone) {
  const biz = {
    '@type': 'LocalBusiness',
    '@id': `${SITE_URL}/#business`,
    name: SITE_NAME,
    url: SITE_URL,
    image: `${SITE_URL}${DEFAULT_OG_IMAGE}`,
    logo: `${SITE_URL}/logo.png`,
    email: SITE_EMAIL,
    priceRange: '$$',
    areaServed: [
      { '@type': 'City', name: 'Mississauga' },
      { '@type': 'City', name: 'Oakville' },
      { '@type': 'City', name: 'Milton' },
      { '@type': 'Place', name: 'Etobicoke, Toronto' },
    ],
  };
  if (phone) biz.telephone = phone;
  return biz;
}

export function faqSchema(faqs) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

export function breadcrumbSchema(path, name) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name, item: abs(path) },
    ],
  };
}

// Full JSON-LD graph for a known route (used by prerender and <Seo />).
export function buildSchemaForPath(path, phone) {
  const meta = PAGE_META[path];
  const graph = [];
  if (path === '/') {
    graph.push(businessSchema(phone));
    graph.push({
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { '@id': `${SITE_URL}/#business` },
    });
  }
  if (!meta) return graph.length ? { '@context': 'https://schema.org', '@graph': graph } : null;
  if (meta.service) {
    graph.push({
      '@type': 'Service',
      name: meta.service.name,
      serviceType: 'Alcohol delivery',
      provider: { '@id': `${SITE_URL}/#business` },
      areaServed: { '@type': 'Place', name: meta.service.areaName || 'Mississauga, Oakville, Milton and Etobicoke' },
      offers: { '@type': 'Offer', price: DELIVERY_FEE, priceCurrency: 'CAD', description: 'Standard delivery fee' },
      url: abs(path),
    });
  }
  if (meta.breadcrumb) graph.push(breadcrumbSchema(path, meta.breadcrumb));
  if (meta.faqs?.length) graph.push(faqSchema(meta.faqs));
  return graph.length ? { '@context': 'https://schema.org', '@graph': graph } : null;
}

export const PUBLIC_ROUTES = Object.keys(PAGE_META);
