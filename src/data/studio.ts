export type ServiceCategory =
  | 'All'
  | 'Manicures & Acrylics'
  | 'Pedicures & Toes'
  | 'Nail Art & Care'
  | 'Hair & Esthetics';

export interface StudioService {
  id: string;
  name: string;
  category: Exclude<ServiceCategory, 'All'>;
  price: number;
  pricePlus?: boolean;
  durationMinutes: number;
  summary: string;
  specialistHint?: string;
}

export interface StudioArtisan {
  id: string;
  name: string;
  role: string;
  bio: string;
  focus: string;
  image: string;
  imageAlt: string;
  languageNote?: string;
}

export interface DisciplinePillar {
  id: string;
  title: string;
  description: string;
  startingPrice: string;
  actionLabel: string;
  image: string;
  imageAlt: string;
  categoryTarget: Exclude<ServiceCategory, 'All'>;
}

export interface ClientReview {
  id: string;
  author: string;
  quote: string;
  visitFocus: string;
  rating: 1 | 2 | 3 | 4 | 5;
}

export interface PortfolioWork {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
}

export const STUDIO_IMAGES = {
  heroStudio: '/src/assets/images/hero_beauty_lab_1796224673001.jpg',
  nailsArtistry: '/src/assets/images/service_nails_artistry_1796224672849.jpg',
  hairColor: '/src/assets/images/service_hair_color_1796224673751.jpg',
  skinGlow: '/src/assets/images/service_skin_glow_1796224673657.jpg',
  pediRitual: '/src/assets/images/atelier_ritual_pedi_1796224675084.jpg',
  studioLounge: '/src/assets/images/studio_space_brooklyn_1796224675218.jpg',
  naimahAcrylics: '/src/assets/images/team_naimah_acrylics_1796226558488.jpg',
  ashleyCuticle: '/src/assets/images/team_ashley_cuticle_prep_1796226557617.jpg',
  leilanieArt: '/src/assets/images/team_leilanie_nail_art_1796226558290.jpg',
} as const;

export const STUDIO_INFO = {
  name: 'Ashtro Beauty Lab',
  shortMark: 'ABL',
  addressLine: '7405 Memphis Ave',
  cityStateZip: 'Brooklyn, OH 44144',
  phoneDisplay: '+1 216-417-0018',
  phoneHref: 'tel:+12164170018',
  email: 'ashtrobeautylab@gmail.com',
  bookingUrl:
    'https://book.squareup.com/appointments/nb9yz36emfn9jd/location/LJTQFSAWA44BD?buttonTextColor=000000&color=d4c7b4&locale=en&referrer=so',
  instagramUrl: 'https://www.instagram.com/ashtrobeautylab/',
  facebookUrl: 'https://www.facebook.com/p/Ashtro-Beauty-Lab-61568526303280/',
  googleReviewsUrl:
    'https://www.google.com/maps/place/Ashtro+Beauty+Lab/data=!4m2!3m1!1s0x0:0x7e78bc21f67ac59a',
  bilingualNote: 'Español',
  hours: [
    { day: 'Monday', time: '8:00 AM – 5:00 PM' },
    { day: 'Tuesday – Friday', time: '9:00 AM – 6:00 PM' },
    { day: 'Saturday', time: '10:00 AM – 3:00 PM' },
    { day: 'Sunday', time: 'Closed' },
  ],
} as const;

export const DISCIPLINE_PILLARS: DisciplinePillar[] = [
  {
    id: 'nails',
    title: 'Nails & Custom Art',
    description:
      'Clean cuticle prep, builder-gel structure for natural nails, sculpted acrylic sets, and Level 1–3 hand-painted designs.',
    startingPrice: 'From $45',
    actionLabel: 'Browse nail menu',
    image: STUDIO_IMAGES.nailsArtistry,
    imageAlt: 'Manicured almond nails in sheer milky rose and micro champagne chrome tips on travertine stone',
    categoryTarget: 'Manicures & Acrylics',
  },
  {
    id: 'hair',
    title: 'Hair & Color',
    description:
      'Custom balayage, soft tonal blending, glosses, and healthy color transformations with licensed cosmetologist Jessie.',
    startingPrice: 'By consultation',
    actionLabel: 'See hair services',
    image: STUDIO_IMAGES.hairColor,
    imageAlt: 'Luminous caramel and espresso dimensional balayage hair waves in a sunlit studio',
    categoryTarget: 'Hair & Esthetics',
  },
  {
    id: 'skin',
    title: 'Skin, Brows & Waxing',
    description:
      'Calm botanical facials, natural eyebrow shaping, and gentle waxing with licensed esthetician Stephanie.',
    startingPrice: 'From $35',
    actionLabel: 'View skin & brows',
    image: STUDIO_IMAGES.skinGlow,
    imageAlt: 'Amber glass botanical facial serum bottle with jade gua sha tool and cream waffle linen on travertine',
    categoryTarget: 'Hair & Esthetics',
  },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  'All',
  'Manicures & Acrylics',
  'Pedicures & Toes',
  'Nail Art & Care',
  'Hair & Esthetics',
];

export const STUDIO_SERVICES: StudioService[] = [
  {
    id: 'gel-manicure',
    name: 'Gel Manicure',
    category: 'Manicures & Acrylics',
    price: 45,
    durationMinutes: 45,
    summary: 'Natural nail care with gentle cuticle work, clean shaping, and long-wear gel polish.',
    specialistHint: 'Ashley or Leilanie',
  },
  {
    id: 'structure-manicure',
    name: 'Structure Manicure',
    category: 'Manicures & Acrylics',
    price: 60,
    durationMinutes: 60,
    summary: 'Builder, Hard Gel, or Rubber Base selected for your natural nails, plus cuticle prep and gel color.',
    specialistHint: 'Ashley or Leilanie',
  },
  {
    id: 'acrylic-overlay',
    name: 'Acrylic Overlay',
    category: 'Manicures & Acrylics',
    price: 50,
    durationMinutes: 55,
    summary: 'A strengthening layer of acrylic over your natural length for clean, chip-free wear.',
    specialistHint: 'Naimah',
  },
  {
    id: 'gel-tips',
    name: 'Gel Tips Extension',
    category: 'Manicures & Acrylics',
    price: 70,
    pricePlus: true,
    durationMinutes: 75,
    summary: 'Full-cover soft gel extensions for instant length and durability, finished with gel polish.',
    specialistHint: 'Ashley or Leilanie',
  },
  {
    id: 'full-set-short',
    name: 'Full Set Acrylic — Short',
    category: 'Manicures & Acrylics',
    price: 60,
    durationMinutes: 75,
    summary: 'Dry manicure prep, full acrylic application, your choice of shape, and gel polish.',
    specialistHint: 'Naimah',
  },
  {
    id: 'full-set-medium',
    name: 'Full Set Acrylic — Medium',
    category: 'Manicures & Acrylics',
    price: 70,
    durationMinutes: 90,
    summary: 'Dry manicure prep, balanced medium acrylic set, choice of shape, and gel color.',
    specialistHint: 'Naimah',
  },
  {
    id: 'full-set-long',
    name: 'Full Set Acrylic — Long',
    category: 'Manicures & Acrylics',
    price: 80,
    durationMinutes: 105,
    summary: 'Dry manicure prep, extended sculpted acrylic set, custom shape, and gel polish.',
    specialistHint: 'Naimah',
  },
  {
    id: 'fill-in-short',
    name: 'Fill In Acrylic — Short',
    category: 'Manicures & Acrylics',
    price: 50,
    durationMinutes: 60,
    summary: 'Within 3 weeks: manicure prep, fresh acrylic fill, reshape, and gel polish.',
    specialistHint: 'Naimah',
  },
  {
    id: 'fill-in-medium',
    name: 'Fill In Acrylic — Medium',
    category: 'Manicures & Acrylics',
    price: 60,
    durationMinutes: 70,
    summary: 'Within 3 weeks: rebalance existing medium acrylics, reshape, and fresh gel polish.',
    specialistHint: 'Naimah',
  },
  {
    id: 'fill-in-long',
    name: 'Fill In Acrylic — Long',
    category: 'Manicures & Acrylics',
    price: 70,
    durationMinutes: 80,
    summary: 'Within 3 weeks: full maintenance on long acrylic sets, reshape, and gel finish.',
    specialistHint: 'Naimah',
  },
  {
    id: 'kids-manicure',
    name: 'Kids Manicure (Ages 6–12)',
    category: 'Manicures & Acrylics',
    price: 30,
    durationMinutes: 30,
    summary: 'Gentle nail file, light cleaning, and fun gel color for ages 6–12.',
  },
  {
    id: 'gel-toes',
    name: 'Gel on Toes',
    category: 'Pedicures & Toes',
    price: 30,
    durationMinutes: 30,
    summary: 'Quick cuticle care, clean shaping, and glossy, long-lasting gel polish.',
  },
  {
    id: 'deluxe-pedicure',
    name: 'Deluxe Pedicure',
    category: 'Pedicures & Toes',
    price: 70,
    durationMinutes: 60,
    summary: 'Warm soak, callus care, exfoliating scrub, relaxing lower-leg massage, and gel polish.',
  },
  {
    id: 'jelly-pedi',
    name: 'Jelly Pedi',
    category: 'Pedicures & Toes',
    price: 70,
    durationMinutes: 65,
    summary: 'Warm jelly soak that softens rough skin and eases tension, followed by scrub, massage, and polish.',
  },
  {
    id: 'art-level-1',
    name: 'Nail Art — Level 1 (Simple)',
    category: 'Nail Art & Care',
    price: 10,
    durationMinutes: 15,
    summary: 'French tips, glazed chrome, subtle dots, or fine minimalist line work.',
  },
  {
    id: 'art-level-2',
    name: 'Nail Art — Level 2 (Intermediate)',
    category: 'Nail Art & Care',
    price: 20,
    durationMinutes: 25,
    summary: 'Ombré fades, foil, marble, layered textures, or hand-painted art across multiple nails.',
  },
  {
    id: 'art-level-3',
    name: 'Nail Art — Level 3 (Advanced / 3D)',
    category: 'Nail Art & Care',
    price: 30,
    durationMinutes: 40,
    summary: '3D sculpted elements, encapsulated art, charms, or detailed custom full-set artwork.',
  },
  {
    id: 'nail-fix',
    name: 'Single Nail Fix',
    category: 'Nail Art & Care',
    price: 5,
    durationMinutes: 15,
    summary: 'Per-nail repair of a broken or chipped nail, shaped and color-matched to your set.',
  },
  {
    id: 'gel-removal',
    name: 'Gel or Tips Removal',
    category: 'Nail Art & Care',
    price: 15,
    durationMinutes: 20,
    summary: 'Gentle soak-off removal that keeps your natural nails smooth and intact.',
  },
  {
    id: 'acrylic-removal',
    name: 'Acrylic Removal',
    category: 'Nail Art & Care',
    price: 20,
    durationMinutes: 30,
    summary: 'Complete acrylic soak-off followed by light buffing and nourishing cuticle oil.',
  },
  {
    id: 'hair-color-consult',
    name: 'Dimensional Color & Blending',
    category: 'Hair & Esthetics',
    price: 145,
    pricePlus: true,
    durationMinutes: 150,
    summary: 'Custom color transformations, balayage, seamless blending, and styled finish with Jessie.',
    specialistHint: 'Jessie',
  },
  {
    id: 'glow-facial',
    name: 'Custom Glow Facial',
    category: 'Hair & Esthetics',
    price: 85,
    durationMinutes: 60,
    summary: 'Deep cleanse, gentle exfoliation, relaxing facial massage, and hydrating glow treatment.',
    specialistHint: 'Stephanie',
  },
  {
    id: 'brow-wax-shape',
    name: 'Brow Shaping & Waxing',
    category: 'Hair & Esthetics',
    price: 35,
    durationMinutes: 30,
    summary: 'Clean facial waxing and natural eyebrow shaping tailored to your face.',
    specialistHint: 'Stephanie',
  },
];

export const STUDIO_ARTISANS: StudioArtisan[] = [
  {
    id: 'naimah',
    name: 'Naimah',
    role: 'Acrylic Specialist',
    focus: 'Custom Acrylic Sets & Warm Care',
    bio: 'Our acrylic girl, bringing warmth, creativity, and well-balanced sets to every client she works with.',
    image: STUDIO_IMAGES.naimahAcrylics,
    imageAlt: 'Medium blush-nude sculpted acrylic nails with fine gold leaf accents created by Naimah',
  },
  {
    id: 'ashley',
    name: 'Ashley',
    role: 'Nail Artist',
    focus: 'Nail Prep & Clean Design',
    bio: 'Manicurista apasionada por el diseño y preparación de la uña, creando resultados impecables.',
    languageNote: 'Español · English',
    image: STUDIO_IMAGES.ashleyCuticle,
    imageAlt: 'Precision dry cuticle prep and sheer milky builder gel manicure shaped by Ashley',
  },
  {
    id: 'leilanie',
    name: 'Leilanie',
    role: 'Advanced Manicurist',
    focus: 'Classics & Hand-Painted Sets',
    bio: 'Offers personalized nail services—from timeless clean classics to custom hand-painted designs.',
    image: STUDIO_IMAGES.leilanieArt,
    imageAlt: 'Hand-painted bronze marble swirls and micro French nail art crafted by Leilanie',
  },
  {
    id: 'jessie',
    name: 'Jessie',
    role: 'Licensed Cosmetologist',
    focus: 'Color & Blending',
    bio: 'Specialized in rich color transformations and seamless, natural-looking blending techniques.',
    image: STUDIO_IMAGES.hairColor,
    imageAlt: 'Dimensional caramel and espresso balayage hair blending styled by Jessie',
  },
  {
    id: 'stephanie',
    name: 'Stephanie',
    role: 'Licensed Esthetician',
    focus: 'Brows, Waxing & Facials',
    bio: 'Specialized in gentle waxing, eyebrow shaping, facials, and helping bring out your natural glow.',
    image: STUDIO_IMAGES.skinGlow,
    imageAlt: 'Botanical glow facial serum and jade gua sha skincare ritual by Stephanie',
  },
];

export const PORTFOLIO_WORK: PortfolioWork[] = [
  {
    id: 'sculpted-acrylics',
    title: 'Sculpted acrylics',
    image: STUDIO_IMAGES.naimahAcrylics,
    imageAlt: 'Blush-nude sculpted acrylic nails with fine gold leaf accents',
  },
  {
    id: 'dimensional-color',
    title: 'Dimensional color',
    image: STUDIO_IMAGES.hairColor,
    imageAlt: 'Caramel and espresso dimensional balayage styled in soft waves',
  },
  {
    id: 'natural-nail-prep',
    title: 'Natural nail care',
    image: STUDIO_IMAGES.ashleyCuticle,
    imageAlt: 'Sheer milky builder gel manicure with clean cuticle preparation',
  },
  {
    id: 'hand-painted-art',
    title: 'Hand-painted detail',
    image: STUDIO_IMAGES.leilanieArt,
    imageAlt: 'Hand-painted bronze marble swirls and micro French nail art',
  },
  {
    id: 'custom-nail-art',
    title: 'Custom nail art',
    image: STUDIO_IMAGES.nailsArtistry,
    imageAlt: 'Almond nails in sheer milky rose with micro champagne chrome tips',
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'review-1',
    author: 'Ashley O.',
    visitFocus: 'Studio Vibe & Nails',
    quote: 'Amoooo el buen ambiente que se percibe en el salon...',
    rating: 5,
  },
  {
    id: 'review-2',
    author: 'Laura S.',
    visitFocus: 'Care & Communication',
    quote: "Love the service, communication and treatment you get at ABL! You can't go wrong. I'll recommend it every time.",
    rating: 5,
  },
  {
    id: 'review-3',
    author: 'Suzette M.',
    visitFocus: 'Brooklyn Client',
    quote: "ABL is the best around! Don't hesitate book now!",
    rating: 5,
  },
  {
    id: 'review-4',
    author: 'Lee Rodriguez',
    visitFocus: 'Google review · Stylist, atmosphere & prices',
    quote: 'Top stylist, great atmosphere & prices.',
    rating: 5,
  },
  {
    id: 'review-5',
    author: 'Lilly DB',
    visitFocus: 'Google review · Studio atmosphere',
    quote: 'The vibe is trendy, hip, chill with great music.',
    rating: 5,
  },
];
