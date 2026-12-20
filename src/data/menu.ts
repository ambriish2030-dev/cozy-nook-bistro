export type DietaryTag = 'Veg' | 'Non-Veg' | 'Veg / Non-Veg' | 'Beverage' | 'Dessert';

export interface MenuItem {
  id: string;
  name: string;
  categoryId: MenuCategoryId;
  subGroup: string;
  price: number | null;
  priceLabel?: string;
  dietary: DietaryTag;
  description: string;
  featured?: boolean;
}

export type MenuCategoryId =
  | 'thalis-combos'
  | 'north-indian-tandoori-breads'
  | 'indo-chinese-momos-soups'
  | 'breakfast-snacks-cafe'
  | 'continental-beverages-desserts';

export interface MenuCategory {
  id: MenuCategoryId;
  title: string;
  shortTitle: string;
  indicativeRange: string;
  rangeNote?: string;
  image: string;
  imageAlt: string;
  subGroupList: string[];
  summary: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'thalis-combos',
    title: 'Thalis & Combos',
    shortTitle: 'Thalis & Combos',
    indicativeRange: '₹199 – ₹499',
    image: '/images/cnb-indian-thali.png',
    imageAlt: 'AI-generated illustration of a complete Indian thali on brass tableware',
    subGroupList: ['Thalis and combos'],
    summary:
      'Complete meal platters combining curries, dals, rice, freshly baked breads, and accompaniments for balanced everyday dining.',
  },
  {
    id: 'north-indian-tandoori-breads',
    title: 'North Indian, Tandoori & Breads',
    shortTitle: 'North Indian & Tandoori',
    indicativeRange: '₹15 – ₹459',
    rangeNote: 'Lower end reflects single accompaniments and breads; main curries and biryanis range higher.',
    image: '/images/cnb-north-indian-curry.png',
    imageAlt: 'AI-generated illustration of Kadai Paneer curry garnished with fresh herbs',
    subGroupList: ['North Indian curries and breads', 'Tandoori dishes', 'Biryanis and pulaos'],
    summary:
      'Slow-simmered lentils and rich paneer gravies paired with smoky tandoori starters, aromatic biryanis, breads, and raita.',
  },
  {
    id: 'indo-chinese-momos-soups',
    title: 'Indo-Chinese, Momos & Soups',
    shortTitle: 'Indo-Chinese & Momos',
    indicativeRange: '₹99 – ₹389',
    image: '/images/cnb-momos.png',
    imageAlt: 'AI-generated illustration of steamed and pan-fried momos with dipping sauces',
    subGroupList: ['Indo-Chinese dishes', 'Momos and soups', 'Noodles and thukpa'],
    summary:
      'Hill-station favourites from warm thukpa bowls and steamed momos to wok-tossed noodles, fried rice, and classic Indo-Chinese starters.',
  },
  {
    id: 'breakfast-snacks-cafe',
    title: 'Breakfast, Snacks & Café Bites',
    shortTitle: 'Breakfast & Café Bites',
    indicativeRange: '₹49 – ₹359',
    image: '/images/cnb-tandoori-platter.png',
    imageAlt: 'AI-generated illustration of grilled bites and bistro snack assortment',
    subGroupList: ['Breakfast and snacks'],
    summary:
      'All-day café comfort from stuffed parathas, chana bhatura, and kathi rolls to burgers, sandwiches, and small plates.',
  },
  {
    id: 'continental-beverages-desserts',
    title: 'Continental, Beverages & Desserts',
    shortTitle: 'Continental & Beverages',
    indicativeRange: '₹79 – ₹599',
    image: '/images/cnb-cafe-beverage.png',
    imageAlt: 'AI-generated illustration of iced coffee in a tall glass on warm stone',
    subGroupList: ['Continental dishes', 'Café beverages', 'Desserts'],
    summary:
      'Wood-inspired comfort classics alongside coffees, shakes, mojitos, and sweet bistro finishes.',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // 1. Thalis & Combos
  {
    id: 'veg-thali',
    name: 'Veg Thali',
    categoryId: 'thalis-combos',
    subGroup: 'Thalis and combos',
    price: 199,
    dietary: 'Veg',
    description: 'Traditional vegetarian meal combination listed on the researched bistro menu.',
    featured: true,
  },
  {
    id: 'deluxe-non-veg-thali',
    name: 'Deluxe Non-Veg Thali',
    categoryId: 'thalis-combos',
    subGroup: 'Thalis and combos',
    price: 499,
    dietary: 'Non-Veg',
    description: 'Hearty deluxe non-vegetarian thali offering multiple Indian preparations in one meal.',
    featured: true,
  },
  {
    id: 'veg-meal-combos',
    name: 'Vegetarian Meal Combinations',
    categoryId: 'thalis-combos',
    subGroup: 'Thalis and combos',
    price: null,
    dietary: 'Veg',
    description: 'Assorted single-person vegetarian combo meals noted in menu research.',
  },
  {
    id: 'indo-chinese-combos',
    name: 'Indo-Chinese Combos',
    categoryId: 'thalis-combos',
    subGroup: 'Thalis and combos',
    price: null,
    dietary: 'Veg / Non-Veg',
    description: 'Combined noodle or rice bowls paired with Indo-Chinese starters.',
  },

  // 2. North Indian, Tandoori & Breads
  {
    id: 'dal-tadka',
    name: 'Dal Tadka',
    categoryId: 'north-indian-tandoori-breads',
    subGroup: 'North Indian curries and breads',
    price: 209,
    dietary: 'Veg',
    description: 'Comforting yellow lentils tempered with aromatic spices.',
    featured: true,
  },
  {
    id: 'kadai-paneer',
    name: 'Kadai Paneer',
    categoryId: 'north-indian-tandoori-breads',
    subGroup: 'North Indian curries and breads',
    price: 289,
    dietary: 'Veg',
    description: 'Cottage cheese simmered with peppers, tomatoes, and freshly crushed spices.',
    featured: true,
  },
  {
    id: 'assorted-curries',
    name: 'Vegetarian & Non-Vegetarian Curries',
    categoryId: 'north-indian-tandoori-breads',
    subGroup: 'North Indian curries and breads',
    price: null,
    dietary: 'Veg / Non-Veg',
    description: 'Full selection of classic North Indian gravies available on the full restaurant menu.',
  },
  {
    id: 'roti-naan-breads',
    name: 'Roti, Naan & Indian Breads',
    categoryId: 'north-indian-tandoori-breads',
    subGroup: 'North Indian curries and breads',
    price: null,
    dietary: 'Veg',
    description: 'Freshly prepared flatbreads, alongside raita and papad accompaniments.',
  },
  {
    id: 'tandoori-starters',
    name: 'Tandoori Starters',
    categoryId: 'north-indian-tandoori-breads',
    subGroup: 'Tandoori dishes',
    price: null,
    dietary: 'Veg / Non-Veg',
    description: 'Char-grilled vegetarian and non-vegetarian starters from the tandoor.',
  },
  {
    id: 'veg-biryani',
    name: 'Veg Biryani',
    categoryId: 'north-indian-tandoori-breads',
    subGroup: 'Biryanis and pulaos',
    price: 259,
    dietary: 'Veg',
    description: 'Fragrant spiced basmati rice layered with vegetables and aromatics.',
  },
  {
    id: 'egg-biryani',
    name: 'Egg Biryani',
    categoryId: 'north-indian-tandoori-breads',
    subGroup: 'Biryanis and pulaos',
    price: 319,
    dietary: 'Non-Veg',
    description: 'Seasoned biryani rice prepared with spiced eggs.',
  },
  {
    id: 'chicken-biryani',
    name: 'Chicken Biryani',
    categoryId: 'north-indian-tandoori-breads',
    subGroup: 'Biryanis and pulaos',
    price: 379,
    dietary: 'Non-Veg',
    description: 'Aromatic long-grain biryani layered with tender spiced chicken.',
    featured: true,
  },

  // 3. Indo-Chinese, Momos & Soups
  {
    id: 'chilli-chicken',
    name: 'Chilli Chicken',
    categoryId: 'indo-chinese-momos-soups',
    subGroup: 'Indo-Chinese dishes',
    price: 389,
    dietary: 'Non-Veg',
    description: 'Popular Indo-Chinese wok-tossed chicken starter with peppers and chillies.',
    featured: true,
  },
  {
    id: 'veg-fried-rice',
    name: 'Veg Fried Rice',
    categoryId: 'indo-chinese-momos-soups',
    subGroup: 'Indo-Chinese dishes',
    price: 159,
    dietary: 'Veg',
    description: 'Classic wok-tossed rice with finely chopped vegetables and spring onions.',
  },
  {
    id: 'manchurian-selection',
    name: 'Manchurian Selection',
    categoryId: 'indo-chinese-momos-soups',
    subGroup: 'Indo-Chinese dishes',
    price: null,
    dietary: 'Veg / Non-Veg',
    description: 'Dry and gravy Manchurian preparations featured in researched listings.',
  },
  {
    id: 'momos-selection',
    name: 'Momos (Steamed & Fried)',
    categoryId: 'indo-chinese-momos-soups',
    subGroup: 'Momos and soups',
    price: null,
    dietary: 'Veg / Non-Veg',
    description: 'Himachal café-table staple served with house chilli dipping sauce.',
  },
  {
    id: 'house-soups',
    name: 'Warm Bistro Soups',
    categoryId: 'indo-chinese-momos-soups',
    subGroup: 'Momos and soups',
    price: null,
    dietary: 'Veg / Non-Veg',
    description: 'Hot comfort soups suited to crisp Shimla evenings.',
  },
  {
    id: 'veg-thukpa',
    name: 'Veg Thukpa',
    categoryId: 'indo-chinese-momos-soups',
    subGroup: 'Noodles and thukpa',
    price: 199,
    dietary: 'Veg',
    description: 'Hearty Himalayan-style vegetable noodle soup.',
  },
  {
    id: 'chicken-thukpa',
    name: 'Chicken Thukpa',
    categoryId: 'indo-chinese-momos-soups',
    subGroup: 'Noodles and thukpa',
    price: 249,
    dietary: 'Non-Veg',
    description: 'Warm broth with noodles, vegetables, and shredded chicken.',
  },
  {
    id: 'noodles-selection',
    name: 'Wok-Tossed Noodles',
    categoryId: 'indo-chinese-momos-soups',
    subGroup: 'Noodles and thukpa',
    price: null,
    dietary: 'Veg / Non-Veg',
    description: 'Hakka and Indo-Chinese noodle varieties noted in the bistro catalogue.',
  },

  // 4. Breakfast, Snacks & Café Bites
  {
    id: 'hummus-falafel',
    name: 'Hummus Falafel',
    categoryId: 'breakfast-snacks-cafe',
    subGroup: 'Breakfast and snacks',
    price: 219,
    dietary: 'Veg',
    description: 'Crispy falafel paired with creamy hummus for a lighter café plate.',
  },
  {
    id: 'paneer-kathi-roll',
    name: 'Paneer Kathi Roll',
    categoryId: 'breakfast-snacks-cafe',
    subGroup: 'Breakfast and snacks',
    price: 199,
    dietary: 'Veg',
    description: 'Spiced cottage cheese wrapped in a warm flaky flatbread.',
    featured: true,
  },
  {
    id: 'cheese-roll',
    name: 'Cheese Roll',
    categoryId: 'breakfast-snacks-cafe',
    subGroup: 'Breakfast and snacks',
    price: 189,
    dietary: 'Veg',
    description: 'Savoury melted-cheese filled roll for quick takeaway or dine-in bites.',
  },
  {
    id: 'chana-bhatura',
    name: 'Chana Bhatura',
    categoryId: 'breakfast-snacks-cafe',
    subGroup: 'Breakfast and snacks',
    price: 179,
    dietary: 'Veg',
    description: 'Classic Punjabi spiced chickpeas served with fluffy golden bhaturas.',
  },
  {
    id: 'veg-delight-burger',
    name: 'Veg Delight Burger',
    categoryId: 'breakfast-snacks-cafe',
    subGroup: 'Breakfast and snacks',
    price: 119,
    dietary: 'Veg',
    description: 'Crispy vegetable patty burger served with fresh greens and dressing.',
  },
  {
    id: 'chicken-burger',
    name: 'Chicken Burger',
    categoryId: 'breakfast-snacks-cafe',
    subGroup: 'Breakfast and snacks',
    price: 179,
    dietary: 'Non-Veg',
    description: 'Seasoned chicken burger crafted for casual café dining.',
  },
  {
    id: 'breakfast-snacks-more',
    name: 'Stuffed Parathas, Sandwiches, Wraps, Omelettes & Pakoras',
    categoryId: 'breakfast-snacks-cafe',
    subGroup: 'Breakfast and snacks',
    price: null,
    dietary: 'Veg / Non-Veg',
    description: 'Broad morning and tea-time snacks listed in the ~150-item restaurant research.',
  },

  // 5. Continental, Beverages & Desserts
  {
    id: 'continental-selection',
    name: 'Pizza, Pasta, Sizzlers & Salads',
    categoryId: 'continental-beverages-desserts',
    subGroup: 'Continental dishes',
    price: null,
    dietary: 'Veg / Non-Veg',
    description: 'Continental plates including baked pizzas, pasta bowls, hot sizzlers, and fresh salads.',
  },
  {
    id: 'classic-hot-coffee',
    name: 'Classic Hot Coffee',
    categoryId: 'continental-beverages-desserts',
    subGroup: 'Café beverages',
    price: 79,
    dietary: 'Beverage',
    description: 'Freshly brewed warm coffee suited to cool New Shimla afternoons.',
    featured: true,
  },
  {
    id: 'dalgona-coffee',
    name: 'Dalgona Coffee',
    categoryId: 'continental-beverages-desserts',
    subGroup: 'Café beverages',
    price: 159,
    dietary: 'Beverage',
    description: 'Whipped café coffee served over chilled or warm milk.',
  },
  {
    id: 'mojitos-shakes',
    name: 'Mojitos & Shakes',
    categoryId: 'continental-beverages-desserts',
    subGroup: 'Café beverages',
    price: null,
    dietary: 'Beverage',
    description: 'Refreshing coolers and thick café shakes available on the beverage menu.',
  },
  {
    id: 'desserts-pancakes',
    name: 'Desserts & Pancakes',
    categoryId: 'continental-beverages-desserts',
    subGroup: 'Desserts',
    price: null,
    dietary: 'Dessert',
    description: 'Warm pancakes and sweet bistro finishes to round off a meal.',
  },
];
