export type GalleryCategory =
  | 'All'
  | 'Indian Classics'
  | 'Indo-Chinese & Momos'
  | 'Café & Desserts'
  | 'Bistro Ambience';

export interface GalleryImage {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  src: string;
  width: number;
  height: number;
  aspect: '16:9' | '4:3';
  caption: string;
  alt: string;
}

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All',
  'Indian Classics',
  'Indo-Chinese & Momos',
  'Café & Desserts',
  'Bistro Ambience',
];

export const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: 'hero-spread',
    title: 'Signature Bistro Table Spread',
    category: 'Indian Classics',
    src: '/images/cnb-hero-food-spread.png',
    width: 1344,
    height: 756,
    aspect: '16:9',
    caption: 'Illustrative concept spread featuring North Indian curries, biryani, naan, tandoori starters, and coolers.',
    alt: 'AI-generated editorial spread of Indian curries, biryani, naan, tandoori platter, and lime cooler on a dark timber table',
  },
  {
    id: 'north-indian-curry',
    title: 'Kadai Paneer & Rich Curries',
    category: 'Indian Classics',
    src: '/images/cnb-north-indian-curry.png',
    width: 1152,
    height: 864,
    aspect: '4:3',
    caption: 'Illustrative food visual representing North Indian paneer and spiced tomato gravies.',
    alt: 'AI-generated close-up of Kadai Paneer curry with roasted peppers, onions, and ginger juliennes in a matte dark bowl',
  },
  {
    id: 'tandoori-platter',
    title: 'Tandoori Starters Platter',
    category: 'Indian Classics',
    src: '/images/cnb-tandoori-platter.png',
    width: 1152,
    height: 864,
    aspect: '4:3',
    caption: 'Illustrative grill presentation showing vegetarian paneer tikka, chicken tikka, and seekh skewers.',
    alt: 'AI-generated slate platter of char-grilled paneer tikka, chicken tikka, and seekh kebabs with mint chutney',
  },
  {
    id: 'indian-thali',
    title: 'Traditional Brass Thali',
    category: 'Indian Classics',
    src: '/images/cnb-indian-thali.png',
    width: 1152,
    height: 864,
    aspect: '4:3',
    caption: 'Illustrative full-meal thali presentation with dal, paneer curry, mixed vegetables, rice, rotis, and raita.',
    alt: 'AI-generated overhead photograph of an Indian brass thali with multiple bowls, basmati rice, rotis, papad, and buttermilk',
  },
  {
    id: 'biryani',
    title: 'Copper Handi Biryani',
    category: 'Indian Classics',
    src: '/images/cnb-biryani.png',
    width: 1152,
    height: 864,
    aspect: '4:3',
    caption: 'Illustrative presentation of fragrant spiced biryani served with cucumber raita.',
    alt: 'AI-generated chicken biryani served in a hammered copper handi with crispy onions, whole spices, and mint',
  },
  {
    id: 'indo-chinese',
    title: 'Indo-Chinese Wok Selection',
    category: 'Indo-Chinese & Momos',
    src: '/images/cnb-indo-chinese-food.png',
    width: 1152,
    height: 864,
    aspect: '4:3',
    caption: 'Illustrative pairing of fried rice, chilli starter, and hakka noodles.',
    alt: 'AI-generated Indo-Chinese spread with vegetable fried rice, chilli paneer, hakka noodles, and red chilli sauce',
  },
  {
    id: 'momos',
    title: 'Steamed & Pan-Fried Momos',
    category: 'Indo-Chinese & Momos',
    src: '/images/cnb-momos.png',
    width: 1152,
    height: 864,
    aspect: '4:3',
    caption: 'Illustrative plate of steamed and pan-seared momos accompanied by spicy red chutney.',
    alt: 'AI-generated platter of steamed and pan-fried momos alongside bamboo steamer baskets and dipping bowls',
  },
  {
    id: 'noodles-soup',
    title: 'Noodles & Warm Bistro Soup',
    category: 'Indo-Chinese & Momos',
    src: '/images/cnb-noodles-soup.png',
    width: 1152,
    height: 864,
    aspect: '4:3',
    caption: 'Illustrative pairing of wok-tossed noodles and steaming comfort soup for Shimla evenings.',
    alt: 'AI-generated stir-fried vegetable noodles paired with a steaming bowl of crispy-noodle vegetable soup',
  },
  {
    id: 'cafe-beverage',
    title: 'Chilled Bistro Coffee',
    category: 'Café & Desserts',
    src: '/images/cnb-cafe-beverage.png',
    width: 1152,
    height: 864,
    aspect: '4:3',
    caption: 'Illustrative café beverage visual representing CNB coffee and cold drink options.',
    alt: 'AI-generated tall glass of iced coffee with cream swirl and roasted coffee beans on a warm stone table',
  },
  {
    id: 'dessert',
    title: 'Warm Pancakes & Ice Cream',
    category: 'Café & Desserts',
    src: '/images/cnb-dessert.png',
    width: 1152,
    height: 864,
    aspect: '4:3',
    caption: 'Illustrative dessert presentation representing café pancakes and sweet plates.',
    alt: 'AI-generated stack of chocolate pancakes topped with vanilla ice cream, chocolate sauce, strawberries, and banana slices',
  },
  {
    id: 'bistro-interior',
    title: 'Contemporary Himalayan Interior',
    category: 'Bistro Ambience',
    src: '/images/cnb-bistro-interior.png',
    width: 1344,
    height: 756,
    aspect: '16:9',
    caption: 'Illustrative architectural concept inspired by timber beams, forest greens, and Shimla hillside views.',
    alt: 'AI-generated bistro dining room with deep green walls, warm timber ceiling beams, and windows facing misty pine hills',
  },
  {
    id: 'dining-ambience',
    title: 'Evening Table Hospitality',
    category: 'Bistro Ambience',
    src: '/images/cnb-dining-ambience.png',
    width: 1344,
    height: 756,
    aspect: '16:9',
    caption: 'Illustrative dining lifestyle visual showcasing group seating and shared bistro dishes.',
    alt: 'AI-generated evening bistro dining table with olive velvet booth seating and shared Indian dishes under warm lighting',
  },
];
