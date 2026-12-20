export interface BusinessService {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  note: string;
  image: string;
  imageAlt: string;
}

export const BUSINESS = {
  name: 'Cozy Nook Bistro',
  shortName: 'CNB',
  brandTitle: 'COZY NOOK',
  brandSubtitle: 'BISTRO · SHIMLA',
  positioning:
    'A welcoming neighbourhood bistro in BCS Market, New Shimla, bringing together Indian classics, tandoori plates, Indo-Chinese comfort dishes, and café beverages.',
  address:
    'Bistro BCS, Cozy Nook, Near Mahila Police Station, BCS Market, New Shimla, Shimla, Himachal Pradesh 171009',
  shortAddress: 'BCS Market, New Shimla, Shimla 171009',
  pinNotice:
    'Postal PIN code requires owner confirmation prior to live launch (listed as 171009 on Google Business results and 171002 on Magicpin).',
  phoneDisplay: '+91 78329 65000',
  phoneHref: 'tel:+917832965000',
  whatsappNumber: '917832965000',
  whatsappNote:
    'Clicking WhatsApp opens a pre-filled message to +91 78329 65000. Enquiries and table or order requests are not automatically confirmed; WhatsApp availability requires live verification.',
  hours: 'Monday – Sunday, 10:00 AM – 10:00 PM',
  hoursShort: 'Daily · 10:00 AM – 10:00 PM',
  hoursNotice: 'Operating hours are based on public business listings and remain subject to restaurant confirmation.',
  instagramHandle: '@cozynookbistro65000',
  instagramUrl: 'https://www.instagram.com/cozynookbistro65000/',
  googleListingUrl: 'https://www.google.com/search?kgmid=%2Fg%2F11ypvw1zly',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Bistro%20BCS,%20Cozy%20Nook,%20Near%20Mahila%20Police%20Station,%20BCS%20Market,%20New%20Shimla,%20Shimla,%20Himachal%20Pradesh%20171009&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapsDirectionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Cozy+Nook+Bistro+BCS+Market+New+Shimla+Shimla+171009',
  swiggyUrl:
    'https://www.swiggy.com/city/shimla/cozy-nook-bistro-south-shimla-rest1421478',
  swiggyNotice:
    'Researched Swiggy listing link. Delivery serviceability, live menu availability, and prices vary by delivery radius and time of day—please confirm availability inside the Swiggy app or website.',
  zomatoNotice:
    'Zomato ordering link is currently pending verification of the official restaurant page. Please call or check directly with the bistro before ordering.',
  demoDisclosure:
    'Independent AMENTRA Portfolio Demo (LEAD-37). This concept website is not commissioned, endorsed, or officially operated by Cozy Nook Bistro. Original concept identity only; no official logo, email, or verified ratings are claimed.',
  aiImageDisclosure:
    'All food, interior, and dining atmosphere images shown across this concept website are AI-generated illustrative visuals created for design demonstration purposes, not actual photographs of Cozy Nook Bistro.',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const SERVICES: BusinessService[] = [
  {
    id: 'dine-in',
    title: 'Dine-In Experience',
    subtitle: 'Casual Neighbourhood Dining',
    description:
      'Settle in at BCS Market, New Shimla for unhurried lunches, family dinners, or casual coffee meet-ups across a broad Indian, Indo-Chinese, and café-style menu.',
    highlights: [
      'Vegetarian and non-vegetarian dining options',
      'Full thalis, shared platters, and café beverages',
      'Open daily from 10:00 AM to 10:00 PM (listed hours)',
    ],
    note: 'Walk-in seating or direct phone enquiry recommended—no online booking engine is operated through this demo.',
    image: '/images/cnb-dining-ambience.png',
    imageAlt: 'AI-generated illustration of a contemporary bistro dining table with Indian food spread',
  },
  {
    id: 'takeaway-pickup',
    title: 'Takeaway & Pickup',
    subtitle: 'Convenient Counter Collection',
    description:
      'Located near Mahila Police Station in BCS Market, takeaway and pickup allow local residents and passers-by to collect freshly prepared meals, snacks, or coffees for home or office.',
    highlights: [
      'Ideal for quick snacks, rolls, burgers, and hot coffee',
      'Convenient collection from BCS Market, New Shimla',
      'Enquire directly by phone before heading over',
    ],
    note: 'Please call +91 78329 65000 directly to check dish readiness and active pickup availability.',
    image: '/images/cnb-indian-thali.png',
    imageAlt: 'AI-generated illustration of an Indian thali with curries, breads, rice, and accompaniments',
  },
  {
    id: 'home-delivery',
    title: 'Home Delivery',
    subtitle: 'External Platform & Local Access',
    description:
      'Cozy Nook Bistro is listed for online food delivery across South Shimla via external delivery partners, making neighbourhood Indian, biryani, and momo favourites accessible at home.',
    highlights: [
      'Listed on Swiggy (coverage varies by neighbourhood radius)',
      'Zomato listing pending official URL verification',
      'Direct phone enquiry available for local questions',
    ],
    note: 'Delivery availability depends on your exact Shimla location and partner coverage—some addresses may fall outside active delivery zones.',
    image: '/images/cnb-indo-chinese-food.png',
    imageAlt: 'AI-generated illustration of Indo-Chinese chilli paneer, fried rice, and noodles',
  },
];
