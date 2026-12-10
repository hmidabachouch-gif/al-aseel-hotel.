export type PhotoCategory =
  | 'All'
  | 'Exterior'
  | 'Rooms'
  | 'Amenities'
  | 'From visitors'
  | 'Street View & 360°';

export interface HotelPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: Exclude<PhotoCategory, 'All'>;
  author?: string;
}

export interface RoomOption {
  id: string;
  name: string;
  sizeSqm: number;
  bedding: string;
  maxGuests: number;
  baseRateQar: number;
  highlights: string[];
  image: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  source: 'Google' | 'Trip.com' | 'Tripadvisor' | 'Visitor Update';
  rating: number;
  dateLabel: string;
  text: string;
  isArabic?: boolean;
  translatedText?: string;
  helpfulCount: number;
  stayType?: string;
}

export interface LandmarkItem {
  id: string;
  name: string;
  category: 'Airport' | 'Culture' | 'Transit' | 'Commercial';
  distanceKm: number;
  driveMinutes: number;
  direction: string;
  coordinates: { x: number; y: number };
}

export const HOTEL_IMAGES = {
  exterior: '/assets/aistudio/Capture_d__cran_2026-12-10_121324_c518f8ed.png',
  room: '/assets/aistudio/Capture_d__cran_2026-12-10_121255_ee53b566.png',
  bathroom: '/assets/aistudio/Capture_d__cran_2026-12-10_121252_7ac079c2.png',
  pool: '/assets/aistudio/Capture_d__cran_2026-12-10_121259_e530f5ca.png',
  reception: '/assets/aistudio/Capture_d__cran_2026-12-10_121308_020826cc.png',
  lobby: '/assets/aistudio/Capture_d__cran_2026-12-10_121316_5c7b49ec.png',
} as const;

export const HOTEL_PROFILE = {
  name: 'Al Aseel Hotel',
  arabicName: 'فندق الأصيل',
  rating: 3.9,
  reviewCount: 577,
  starLabel: '3-star hotel',
  address: '55 Al Arab St, Doha',
  plusCode: '7GCQ+W7 Doha',
  website: 'alaseelhotel.com',
  phone: '3390 2458',
  checkInTime: '2:00 PM',
  checkOutTime: '12:00 PM',
  locationScore: 4.2,
  locationSummaryTitle: 'Great for visitors',
  description:
    'Set on a commercial street, this upscale hotel is 3 km from Hamad International Airport, and 4 km from the Museum of Islamic Art along the Gulf.',
  basePriceQar: 228,
};

export const INITIAL_PHOTOS: HotelPhoto[] = [
  {
    id: 'photo-exterior-1',
    src: HOTEL_IMAGES.exterior,
    alt: 'Al Aseel Hotel (فندق الأصيل) exterior entrance and facade on Al Arab Street',
    caption: 'Main entrance & facade — Al Aseel Hotel (فندق الأصيل)',
    category: 'Exterior',
    author: 'Property Photo',
  },
  {
    id: 'photo-room-1',
    src: HOTEL_IMAGES.room,
    alt: 'Al Aseel Hotel guest bedroom with king bed, mirrored wardrobe, and wood paneling',
    caption: 'Guest bedroom with cushioned headboard & wardrobe',
    category: 'Rooms',
    author: 'Property Photo',
  },
  {
    id: 'photo-bath-1',
    src: HOTEL_IMAGES.bathroom,
    alt: 'Guest bathroom with mosaic tile wall, wooden vanity, and vessel sink',
    caption: 'En-suite guest bathroom with travertine & mosaic finishes',
    category: 'Rooms',
    author: 'Property Photo',
  },
  {
    id: 'photo-pool-1',
    src: HOTEL_IMAGES.pool,
    alt: 'Outdoor swimming pool with stone deck and sun loungers at Al Aseel Hotel',
    caption: 'Outdoor rooftop swimming pool & sun deck',
    category: 'Amenities',
    author: 'Property Photo',
  },
  {
    id: 'photo-reception-1',
    src: HOTEL_IMAGES.reception,
    alt: 'Al Aseel Hotel marble reception desk with Arabic and English signage',
    caption: '24-hour reception desk (الإستقبال)',
    category: 'Amenities',
    author: 'Property Photo',
  },
  {
    id: 'photo-lobby-1',
    src: HOTEL_IMAGES.lobby,
    alt: 'Hotel lobby seating lounge with travertine columns and armchairs',
    caption: 'Ground-floor lobby lounge seating',
    category: 'From visitors',
    author: 'Visitor Photo',
  },
];

export const ROOM_OPTIONS: RoomOption[] = [
  {
    id: 'std-queen',
    name: 'Standard Queen Room',
    sizeSqm: 28,
    bedding: '1 Queen Bed',
    maxGuests: 2,
    baseRateQar: 228,
    highlights: ['Air-conditioned', 'Free Wi-Fi', 'Work desk', 'En-suite shower'],
    image: HOTEL_IMAGES.room,
  },
  {
    id: 'sup-twin',
    name: 'Superior Twin Room',
    sizeSqm: 32,
    bedding: '2 Twin Beds',
    maxGuests: 2,
    baseRateQar: 235,
    highlights: ['Commercial street view', 'Tea & coffee tray', 'Free Wi-Fi', 'Blackout drapery'],
    image: HOTEL_IMAGES.room,
  },
  {
    id: 'exec-suite',
    name: 'Executive Courtyard Suite',
    sizeSqm: 44,
    bedding: '1 King Bed + Sofa',
    maxGuests: 4,
    baseRateQar: 298,
    highlights: ['Separate seating lounge', 'Outdoor pool access', 'Laundry discount', 'Free parking'],
    image: HOTEL_IMAGES.pool,
  },
];

export const HIGHLIGHTED_AMENITIES = [
  { id: 'wifi', name: 'Free Wi-Fi', detail: 'High-speed coverage in rooms & lobby' },
  { id: 'parking', name: 'Free parking', detail: 'On-site covered guest parking' },
  { id: 'pool', name: 'Outdoor pool', detail: 'Open daily 7:00 AM – 9:00 PM' },
  { id: 'ac', name: 'Air-conditioned', detail: 'Individual climate control in all rooms' },
  { id: 'laundry', name: 'Laundry service', detail: 'Same-day pressing & dry cleaning' },
  { id: 'restaurant', name: 'Restaurant', detail: 'Regional Arabic & international dining' },
];

export const EXTENDED_AMENITIES = [
  '24-hour front desk',
  'Airport shuttle access (3 km to Hamad International)',
  'Elevator to all guest floors',
  'Daily housekeeping',
  'Luggage storage',
  'Non-smoking rooms available',
  'Room service',
  'Currency exchange desk',
  'Prayer room facilities',
  'Safety deposit box',
];

export const INITIAL_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-tripadvisor-1',
    author: '977harrisonl',
    source: 'Tripadvisor',
    rating: 5,
    dateLabel: 'a year ago',
    text: 'I checked in on January 10th 2025, everything was exceptional the receptionist staff were amazing and very professional led by Mr Akilesh who made me feel welcome throughout the stay.',
    helpfulCount: 18,
    stayType: 'Solo transit stay',
  },
  {
    id: 'rev-visitor-arabic-1',
    author: 'Visitor Update',
    source: 'Visitor Update',
    rating: 1,
    dateLabel: '3 years ago',
    text: 'فندق مررره سيئه وتعامل المدير مررره اسوا الاجنبي المنيجر ويستغلون الاشخاص الخليجين وخصوصاً السعودين ويدبلون عليهم السعر وريحت الغرف كلها دخان وريحت الممر خمر ما انصح فيه سيئه لا مكان ولا معامله وحتى بوكنق ماعندهم مغلق من كثر ماهم سيئين',
    isArabic: true,
    translatedText:
      'Very poor experience with the manager’s attitude; felt GCC guests (especially Saudi visitors) were overcharged, and noticed strong smoke odor in rooms and alcohol smell in the corridor. Would not recommend based on that visit.',
    helpfulCount: 14,
    stayType: 'Visitor update',
  },
  {
    id: 'rev-tripcom-1',
    author: 'Trip.com Member',
    source: 'Trip.com',
    rating: 3,
    dateLabel: 'a year ago',
    text: 'Could be better — Convenient location on Al Arab Street for catching an early morning flight from Hamad International Airport, though interior furnishings feel dated.',
    helpfulCount: 7,
    stayType: 'Business trip',
  },
  {
    id: 'rev-google-1',
    author: 'Tariq Al-Mansoor',
    source: 'Google',
    rating: 4,
    dateLabel: '5 months ago',
    text: 'Practical 3-star stay at QAR 228/night. Check-in right at 2:00 PM was smooth, the air conditioning worked well in Doha heat, and parking was straightforward.',
    helpfulCount: 11,
    stayType: 'Couple stay',
  },
  {
    id: 'rev-google-2',
    author: 'Lina & Sami R.',
    source: 'Google',
    rating: 4,
    dateLabel: '8 months ago',
    text: 'Good base near the Museum of Islamic Art and the Corniche. The courtyard outdoor pool was peaceful before noon and the restaurant breakfast had decent variety.',
    helpfulCount: 9,
    stayType: 'Weekend visit',
  },
];

export const NEARBY_LANDMARKS: LandmarkItem[] = [
  {
    id: 'hia',
    name: 'Hamad International Airport',
    category: 'Airport',
    distanceKm: 3.0,
    driveMinutes: 8,
    direction: 'Southeast via Ras Abu Abboud Expy',
    coordinates: { x: 84, y: 74 },
  },
  {
    id: 'mia',
    name: 'Museum of Islamic Art',
    category: 'Culture',
    distanceKm: 4.0,
    driveMinutes: 9,
    direction: 'North along the Gulf Corniche',
    coordinates: { x: 42, y: 20 },
  },
  {
    id: 'metro-mansoura',
    name: 'Al Mansoura Metro (Green Line)',
    category: 'Transit',
    distanceKm: 0.9,
    driveMinutes: 3,
    direction: 'West along B-Ring / Al Arab St',
    coordinates: { x: 25, y: 56 },
  },
  {
    id: 'souq-waqif',
    name: 'Souq Waqif Historic Market',
    category: 'Culture',
    distanceKm: 2.7,
    driveMinutes: 7,
    direction: 'Northwest toward Doha Port',
    coordinates: { x: 22, y: 30 },
  },
];

/**
 * Direct-booking settings. The reservation form opens WhatsApp with the
 * guest's details pre-filled, so no server is needed.
 * Check the number with the hotel before going live.
 */
export const SITE_CONFIG = {
  whatsappNumber: '97433902458', // international format, digits only
  phoneDisplay: '+974 3390 2458',
  email: '', // optional: add the hotel's email to show an email button
  mapsQuery: '7GCQ+W7 Doha',
  // Drop a file at public/videos/tour.mp4 (and optionally public/videos/tour-poster.jpg)
  videoSrc: '/videos/tour.mp4',
  videoPoster: '/videos/tour-poster.jpg',
  hasVideo: false, // set to true once the video file is in place
} as const;
