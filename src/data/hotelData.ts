export interface RoomCategory {
  slug: string;
  path: string;
  name: string;
  climate: 'ac' | 'non-ac';
  climateLabel: string;
  bedConfig: string;
  maxGuests: number;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  amenities: string[];
}

export interface HotelServiceGroup {
  number: string;
  title: string;
  items: string[];
}

export interface LandmarkDistance {
  name: string;
  distance: string;
}

export interface GuestReview {
  id: string;
  author: string;
  quote: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  category: 'Rooms' | 'Hotel & Reception' | 'Banquet & Conference';
  src: string;
  alt: string;
}

export const HOTEL_INFO = {
  name: 'Hotel Sea Lord',
  proprietor: 'Seaking Caters Pvt. Ltd.',
  establishedYear: '2010',
  addressLine1: "167, P. D'Mello Road, Carnac Bunder",
  addressLine2: 'Opp. C.S.T. Railway Station (Platform 18 Side)',
  cityPostal: 'Mumbai – 400 001, Maharashtra, India',
  primaryPhoneDisplay: '+91-9930599308',
  primaryPhoneHref: 'tel:+919930599308',
  receptionPhoneDisplay: '+91-9167567265',
  receptionPhoneHref: 'tel:+919167567265',
  bookingManagerName: 'Mr. Mahesh Rajak',
  bookingManagerPhoneDisplay: '+91-9819642186',
  bookingManagerPhoneHref: 'tel:+919819642186',
  landlines: [
    { display: '+91-22-22615785', href: 'tel:+912222615785' },
    { display: '+91-22-22615786', href: 'tel:+912222615786' },
    { display: '+91-22-22615787', href: 'tel:+912222615787' },
  ],
  primaryEmail: 'stay@hotelsealord.com',
  bookingsEmail: 'bookings@hotelsealord.com',
  whatsappHref:
    'https://wa.me/919930599308?text=Hello%20Hotel%20Sea%20Lord%20Mumbai%2C%20I%20would%20like%20to%20enquire%20about%20room%20availability.',
  mapsHref:
    'https://www.google.com/maps/search/?api=1&query=Hotel+Sea+Lord+167+P+DMello+Road+Carnac+Bunder+CSMT+Mumbai+400001',
  heroImage: '/src/assets/images/real/exterior-11.webp',
  buildingImage: '/src/assets/images/real/hero-1.webp',
  receptionImage: '/src/assets/images/real/service-3.webp',
  conferenceImage: '/src/assets/images/real/conference-1.jpg',
  banquetImage: '/src/assets/images/real/banquet-6.jpg',
  bankDeposit: {
    bankName: 'ICICI Bank',
    accountNumber: '623505377418',
    beneficiary: 'Hotel Sealord (Proprietor: Seaking Caters Pvt. Ltd.)',
  },
};

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    slug: 'deluxe-a-c-room',
    path: '/rooms/deluxe-a-c-room/',
    name: 'Deluxe A/C Room',
    climate: 'ac',
    climateLabel: 'Air Conditioned',
    bedConfig: 'King or Queen Bed',
    maxGuests: 3,
    summary: 'Spacious, well-maintained A/C rooms with seating area and balcony options.',
    description:
      'Our spacious and cosy Deluxe A/C rooms are designed for tourists, families, and business travellers seeking clean, dependable comfort right opposite CSMT.',
    image: '/src/assets/images/real/room-deluxe-ac.webp',
    imageAlt:
      'Deluxe A/C Room at Hotel Sea Lord Mumbai with double bed, red pillows, seating area, and air conditioning',
    highlights: ['Air Conditioned', 'Spacious Layout', '24/7 Room Service'],
    amenities: [
      'Air conditioning & ceiling fan',
      'King or Queen bed with fresh linens',
      'Free Wi-Fi connectivity',
      '24-hour room service & housekeeping',
      'Seating area & cable TV',
      'Attached bath with hot & cold water',
      'Laundry, shoe shine & safe deposit lockers',
    ],
  },
  {
    slug: 'standard-a-c-room',
    path: '/rooms/standard-a-c-room/',
    name: 'Standard A/C Room',
    climate: 'ac',
    climateLabel: 'Air Conditioned',
    bedConfig: 'Queen or Twin Beds',
    maxGuests: 2,
    summary: 'Clean, fully air-conditioned guest rooms with dependable everyday comfort.',
    description:
      'Well-maintained, fully air-conditioned and spotlessly clean rooms fitted with everything you need for a restful business or transit stay in South Mumbai.',
    image: '/src/assets/images/real/room-deluxe-2.webp',
    imageAlt:
      'Standard A/C Room at Hotel Sea Lord Mumbai with white bedding, red runner, window A/C, and bedside telephone',
    highlights: ['Air Conditioned', 'Free Wi-Fi', '24/7 Housekeeping'],
    amenities: [
      'Air conditioning & ceiling fan',
      'Queen or twin beds on request',
      'Free Wi-Fi connectivity',
      '24-hour room service & daily housekeeping',
      'Direct-dial phone & cable TV',
      'Attached bath with hot & cold water',
      'Travel desk & airport transfer support',
    ],
  },
  {
    slug: 'standard-non-a-c-room',
    path: '/rooms/standard-non-a-c-room/',
    name: 'Standard Non-A/C Room',
    climate: 'non-ac',
    climateLabel: 'Non-A/C',
    bedConfig: 'Queen or Twin Beds',
    maxGuests: 2,
    summary: 'Cosy, budget-friendly rooms for solo guests, families, and group tours.',
    description:
      'Designed to suit every budget without compromising cleanliness or hospitality. Group bookings are also available at moderate rates.',
    image: '/src/assets/images/real/room-non-ac.webp',
    imageAlt:
      'Standard Non-A/C Room at Hotel Sea Lord Mumbai with crisp white bed, red accent runner, wardrobe, and dressing mirror',
    highlights: ['Budget-Friendly', 'Free Wi-Fi', 'Group Rates Available'],
    amenities: [
      'Ceiling fan & well-ventilated layout',
      'Fresh linens & daily housekeeping',
      'Free Wi-Fi connectivity',
      '24-hour room service',
      'Attached bath with hot & cold water',
      'Cloak room & safe deposit lockers',
      'Moderate rates for group bookings',
    ],
  },
];

export const HOTEL_SERVICES: HotelServiceGroup[] = [
  {
    number: '01',
    title: '24/7 Hospitality & Room Care',
    items: [
      '24/7 housekeeping & round-the-clock room service',
      'Laundry, shoe shine, postal & courier services on a single call',
      'Safe deposit lockers & cloak room',
      'Special rooms for differently-abled guests',
      'Doctor on call',
    ],
  },
  {
    number: '02',
    title: 'Dining & Group Kitchens',
    items: [
      'Open-air restaurant serving Indian & Chinese food',
      'Separate kitchens available for group bookings',
      '24-hour in-room dining service',
    ],
  },
  {
    number: '03',
    title: 'Travel, Parking & Connectivity',
    items: [
      'Free Wi-Fi & internet access',
      'Travel desk & airport / client pick-up and drop',
      'Car parking & comfortable stay for drivers',
      'STD / ISD / Fax & 24-hour Business Centre',
    ],
  },
];

export const LANDMARK_DISTANCES: LandmarkDistance[] = [
  { name: 'CSMT Railway Station (Platform 18)', distance: '2 min walk' },
  { name: 'Crawford Market & Shopping Arcades', distance: '5 min drive' },
  { name: 'Marine Drive & Fort Area', distance: '10 min drive' },
  { name: 'Gateway of India & Nariman Point', distance: '12 min drive' },
  { name: 'Mumbai International & Domestic Airport', distance: '22 km' },
];

export const GUEST_REVIEWS: GuestReview[] = [
  {
    id: 'rev-1',
    author: 'Shahid Iqbal',
    quote:
      'Nice location right near CSMT Platform 18 with spacious rooms and balconies. Honest food prices and unbeatable convenience.',
  },
  {
    id: 'rev-2',
    author: 'Jogendra Khanda',
    quote:
      'Good hotel management, free Wi-Fi, comfortable accommodation, and helpful catering service.',
  },
  {
    id: 'rev-3',
    author: 'Samir Pandey',
    quote:
      'Very close to CSMT railway terminus in the heart of Mumbai, yet it doesn’t have the crowded feeling.',
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'gal-entrance',
    title: 'Hotel Sea Lord Entrance',
    category: 'Hotel & Reception',
    src: '/src/assets/images/real/exterior-11.webp',
    alt: 'Main entrance of Hotel Sea Lord on P. D’Mello Road opposite CSMT Platform 18',
  },
  {
    id: 'gal-building',
    title: 'Hotel Building Exterior',
    category: 'Hotel & Reception',
    src: '/src/assets/images/real/hero-1.webp',
    alt: 'Exterior view of Hotel Sea Lord building in Carnac Bunder, South Mumbai',
  },
  {
    id: 'gal-reception',
    title: '24-Hour Reception Desk',
    category: 'Hotel & Reception',
    src: '/src/assets/images/real/service-3.webp',
    alt: 'Hotel Sea Lord 24-hour reception counter and guest seating area',
  },
  {
    id: 'gal-deluxe',
    title: 'Deluxe A/C Room',
    category: 'Rooms',
    src: '/src/assets/images/real/room-deluxe-ac.webp',
    alt: 'Spacious Deluxe A/C Room with double bed and seating area at Hotel Sea Lord',
  },
  {
    id: 'gal-deluxe-2',
    title: 'Standard A/C Room',
    category: 'Rooms',
    src: '/src/assets/images/real/room-deluxe-2.webp',
    alt: 'Clean Standard A/C Room with window A/C and red-and-white linens',
  },
  {
    id: 'gal-non-ac',
    title: 'Standard Non-A/C Room',
    category: 'Rooms',
    src: '/src/assets/images/real/room-non-ac.webp',
    alt: 'Bright Standard Non-A/C Room with wardrobe and dressing mirror',
  },
  {
    id: 'gal-room-angle',
    title: 'A/C Guest Room Wardrobe & View',
    category: 'Rooms',
    src: '/src/assets/images/real/room-deluxe-3.webp',
    alt: 'Air-conditioned room interior showing wardrobe and crisp bedding at Hotel Sea Lord',
  },
  {
    id: 'gal-conference',
    title: 'Conference Room',
    category: 'Banquet & Conference',
    src: '/src/assets/images/real/conference-1.jpg',
    alt: 'Hotel Sea Lord Conference Room arranged with white linens and red chairs',
  },
  {
    id: 'gal-banquet',
    title: 'Banquet & Meeting Hall',
    category: 'Banquet & Conference',
    src: '/src/assets/images/real/banquet-6.jpg',
    alt: 'Banquet and meeting room setup with projector screen at Hotel Sea Lord Mumbai',
  },
];
