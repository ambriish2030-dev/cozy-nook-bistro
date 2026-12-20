export interface ConceptOffer {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  featuredItems: string[];
  image: string;
  imageAlt: string;
  whatsappPrompt: string;
}

export const CONCEPT_OFFERS: ConceptOffer[] = [
  {
    id: 'everyday-thali-showcase',
    tag: 'Illustrative Concept · Meal Focus',
    title: 'Everyday Thali Highlight',
    subtitle: 'Veg Thali (₹199) & Deluxe Non-Veg Thali (₹499)',
    description:
      'Concept spotlight demonstrating how Cozy Nook Bistro can feature complete single-plate thali meals for working lunches and neighbourhood diners.',
    featuredItems: [
      'Veg Thali — ₹199 (researched sample price)',
      'Deluxe Non-Veg Thali — ₹499 (researched sample price)',
      'Served during daily 10:00 AM – 10:00 PM hours (subject to confirmation)',
    ],
    image: '/images/cnb-indian-thali.png',
    imageAlt: 'AI-generated illustration of a brass Indian thali meal',
    whatsappPrompt: 'Hello Cozy Nook Bistro, I would like to ask about today’s Veg or Deluxe Non-Veg Thali availability.',
  },
  {
    id: 'evening-momos-coffee',
    tag: 'Illustrative Concept · Café Pairing',
    title: 'Evening Hills Pairing: Momos & Coffee',
    subtitle: 'Warm Bistro Bites & Freshly Brewed Beverages',
    description:
      'A promotional layout concept pairing Himalayan-style steamed or fried momos with Classic Hot Coffee (₹79) or Dalgona Coffee (₹159) for late-afternoon visitors.',
    featuredItems: [
      'Steamed or pan-fried momos (price at restaurant)',
      'Classic Hot Coffee — ₹79 (researched sample price)',
      'Dalgona Coffee — ₹159 (researched sample price)',
    ],
    image: '/images/cnb-momos.png',
    imageAlt: 'AI-generated illustration of steamed and pan-fried momos with dipping sauces',
    whatsappPrompt: 'Hello Cozy Nook Bistro, I wanted to check availability for momos and café beverages today.',
  },
  {
    id: 'family-north-indian-table',
    tag: 'Illustrative Concept · Group Dining',
    title: 'Shared North Indian & Tandoori Table',
    subtitle: 'Curries, Tandoori Starters & Biryani',
    description:
      'Demonstrates a family-friendly feature card combining signature North Indian mains, aromatic biryanis, and char-grilled tandoori starters.',
    featuredItems: [
      'Kadai Paneer — ₹289 · Dal Tadka — ₹209',
      'Veg Biryani — ₹259 · Chicken Biryani — ₹379',
      'Paired with Indian breads and tandoori starters',
    ],
    image: '/images/cnb-tandoori-platter.png',
    imageAlt: 'AI-generated illustration of a mixed tandoori platter with chutneys',
    whatsappPrompt: 'Hello Cozy Nook Bistro, we are planning a casual group meal and wanted to enquire about menu availability.',
  },
  {
    id: 'wok-and-thukpa-feature',
    tag: 'Illustrative Concept · Wok & Bowls',
    title: 'Indo-Chinese & Thukpa Selection',
    subtitle: 'Hot Bowls & Wok Classics for Cool Evenings',
    description:
      'Showcase layout highlighting Cozy Nook’s Indo-Chinese dishes and comforting thukpa noodle bowls suited to Shimla’s evening weather.',
    featuredItems: [
      'Chilli Chicken — ₹389 · Veg Fried Rice — ₹159',
      'Veg Thukpa — ₹199 · Chicken Thukpa — ₹249',
      'Dine-in and takeaway availability subject to confirmation',
    ],
    image: '/images/cnb-noodles-soup.png',
    imageAlt: 'AI-generated illustration of wok noodles and steaming soup bowl',
    whatsappPrompt: 'Hello Cozy Nook Bistro, I would like to enquire about Chilli Chicken, Fried Rice, or Thukpa availability.',
  },
];
