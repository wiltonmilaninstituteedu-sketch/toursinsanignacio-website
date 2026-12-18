import settingsData from '../cms/settings.json';
import teamData from '../cms/team.json';
import reviewsData from '../cms/reviews.json';
import pageHeadersData from '../cms/page-headers.json';

const rawSettings = (settingsData || {}) as Record<string, any>;

export const SITE = {
  name: 'Classic Maya Adventure Tours',
  shortName: 'CMATours',
  logoImage: '/images/cmatours-logo.png',
  faviconImage: '/images/favicon-cmatours.png',
  btbBadgeImage: '/images/btb-gold-standard.png',
  footerDescription:
    'Family-owned San Ignacio tour operator with 15+ years in Belize tourism. 100% private Mayan ruins, caves & countrywide transfers—priced like regular group tours.',
  tagline: 'Private Family-Guided Belize Tours from San Ignacio — Priced Like Regular Group Tours',
  domain: 'https://www.toursinsanignacio.com',
  email: 'bookings@toursinsanignacio.com',
  fallbackEmail: 'cmatours.bz@gmail.com',
  phoneDisplay: '+501 673-8687',
  phoneHref: 'tel:+5016738687',
  whatsappNumber: '5016738687',
  foundedYear: 2019,
  yearsExperience: '15+',
  tripAdvisorRating: '5.0',
  promoCode: 'DIRECTBELIZE',
  promoSavings: 'an Exclusive Direct Discount',
  ...rawSettings,
  address: {
    label: 'Main Office · Santa Elena / San Ignacio',
    street: '#83 George Price Highway',
    city: 'Santa Elena',
    district: 'Cayo District',
    country: 'Belize',
    full: '#83 George Price Highway, Santa Elena, Cayo, Belize',
    lat: 17.1588,
    lng: -89.0696,
    pinCoords: '',
    mapsUrl: '',
    mapEmbedUrl: '',
    ...(rawSettings.address || {}),
  },
  secondAddress: {
    label: 'Mountain Pine Ridge Base · San Antonio Village',
    full: 'San Antonio Village, Mt. Pine Ridge Junction, Cayo, Belize',
    note: 'Convenient gateway base right at the Mountain Pine Ridge junction for Caracol, waterfalls, and highland adventures.',
    pinCoords: '',
    mapsUrl: '',
    mapEmbedUrl: '',
    ...(rawSettings.secondAddress || {}),
  },
  hours: {
    office: 'Mon–Sat: 8:00 AM – 5:00 PM (Belize / Central Time)',
    reservations: 'Daily: 7:00 AM – 9:00 PM (Fast WhatsApp & Email Replies)',
    ...(rawSettings.hours || {}),
  },
  socials: {
    tripadvisor:
      'https://www.tripadvisor.com/Attraction_Review-g291971-d20160306-Reviews-Classic_Maya_Adventure_Tours_CMATours-San_Ignacio_Cayo.html',
    instagram: 'https://www.instagram.com/cmatours.bz/',
    facebook: 'https://www.facebook.com/CmaTours.bz',
    tiktok: 'https://www.tiktok.com/@cmatours.bz',
    ...(rawSettings.socials || {}),
  },
  integrations: {
    defaultCardPaymentUrl: '',
    web3formsAccessKey: '',
    formspreeEndpoint: '',
    googleReviewUrl:
      'https://www.google.com/maps/search/?api=1&query=Classic+Maya+Adventure+Tours+83+George+Price+Highway+Santa+Elena+Belize',
    ...(rawSettings.integrations || {}),
  },
  universalInclusions: rawSettings.universalInclusions || [],
  policies: {
    deposit: 'Pay in full or reserve your dates with a 30% secure card deposit in USD.',
    standardCancel: 'Free cancellation or rescheduling up to 48 hours before your tour (72 hours for Tikal cross-border trips).',
    atmCancel:
      'ATM Cave requires advance pre-booking and carries a 50% refund upon cancellation, as certified ATM cave guides and daily permits are paid upfront once reserved.',
    weatherGuarantee:
      "100% Weather & Cave-Closure Guarantee: If Belize's Institute of Archaeology closes a cave for high water, you choose a free reschedule, tour swap, or full refund.",
    privateRule:
      'Every CMATours excursion is 100% private (your own air-conditioned vehicle and dedicated licensed local guide) — except ATM Cave, where your round-trip hotel transportation stays 100% private and you join a small pre-booked cave group capped at 6 guests at the trailhead per park regulations.',
    ...(rawSettings.policies || {}),
  },
  belizeZooAddon: {
    name: 'The Belize Zoo Wildlife Stop (Add-On Only)',
    priceUsdPerPerson: 45,
    image: '/images/belize-zoo-wildlife.webp',
    summary: '',
    ...(rawSettings.belizeZooAddon || {}),
  },
};

export const PAGE_HEADERS = {
  home: '/images/hero-san-ignacio-belize-jungle.webp',
  homeCtaBanner: '/images/mountain-pine-ridge-rio-on-pools.webp',
  homeBentoRuins: '/images/caracol-caana-temple.webp',
  homeBentoCaves: '/images/cave-tubing-nohoch-cheen.webp',
  homeBentoCulture: '/images/maya-village-culture-day.webp',
  homeBentoBirding: '/images/belize-birding-tour.webp',
  homeTestimonialPhoto: '/images/tour-guests-maya-temple.webp',
  homeGallery: [] as { src: string; alt: string }[],
  tours: '/images/hero-river-valley-aerial.webp',
  packages: '/images/caracol-caana-temple.webp',
  transfers: '/images/belize-airport-private-transfer.webp',
  transferZooPhoto: '/images/belize-zoo-wildlife.webp',
  transferCaveTubingPhoto: '/images/cave-tubing-nohoch-cheen.webp',
  groupTours: '/images/cave-tubing-river-group.webp',
  about: '/images/about-belize-culture.webp',
  aboutStoryPhoto: '/images/tour-guests-maya-temple.webp',
  aboutGallery: [] as { src: string; alt: string }[],
  reviews: '/images/tour-guests-maya-temple.webp',
  reviewsGallery: [] as { src: string; alt: string }[],
  guides: '/images/tikal-temple-pyramids.webp',
  faq: '/images/xunantunich-maya-ruins.webp',
  contact: '/images/xunantunich-maya-ruins.webp',
  tripPlanner: '/images/hero-san-ignacio-belize-jungle.webp',
  terms: '/images/hero-river-valley-aerial.webp',
  privacy: '/images/hero-river-valley-aerial.webp',
  ...(pageHeadersData || {}),
};

export const FOUNDERS = teamData.founders || [];
export const EXTENDED_GUIDES = teamData.extendedGuides || [];
export const VERIFIED_REVIEWS = reviewsData || [];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

interface OfficeLocation {
  full: string;
  pinCoords?: string;
  mapsUrl?: string;
  mapEmbedUrl?: string;
  lat?: number;
  lng?: number;
}

export function parsePinCoords(input?: string): { lat: number; lng: number } | null {
  if (!input) return null;
  const trimmed = input.trim();
  if (!trimmed) return null;

  // Match "!3dLAT!4dLNG" from Google Maps place URLs
  const bangMatch = trimmed.match(/!3d(-?\d+(?:\.\d+)?)!4d(-?\d+(?:\.\d+)?)/);
  if (bangMatch) {
    return { lat: parseFloat(bangMatch[1]), lng: parseFloat(bangMatch[2]) };
  }

  // Match "@LAT,LNG" from Google Maps browser URLs
  const atMatch = trimmed.match(/@(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/);
  if (atMatch) {
    return { lat: parseFloat(atMatch[1]), lng: parseFloat(atMatch[2]) };
  }

  // Match plain "LAT, LNG" pasted directly from Google Maps right-click
  const plainMatch = trimmed.match(/(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/);
  if (plainMatch) {
    const lat = parseFloat(plainMatch[1]);
    const lng = parseFloat(plainMatch[2]);
    if (lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180) {
      return { lat, lng };
    }
  }

  return null;
}

function extractEmbedSrc(input?: string): string {
  if (!input) return '';
  const trimmed = input.trim();
  if (!trimmed) return '';
  // If owner pastes full <iframe src="..."></iframe> from Google Maps "Embed a map", extract src safely
  const iframeMatch = trimmed.match(/src=["']([^"']+)["']/i);
  if (iframeMatch && iframeMatch[1].startsWith('https://')) {
    return iframeMatch[1];
  }
  return trimmed.startsWith('https://') ? trimmed : '';
}

export function getOfficeMapUrls(office: OfficeLocation) {
  const parsed = parsePinCoords(office.pinCoords);
  const customEmbed = extractEmbedSrc(office.mapEmbedUrl);
  const customLink = office.mapsUrl?.trim() || '';

  let embedUrl: string;
  if (customEmbed) {
    embedUrl = customEmbed;
  } else if (parsed) {
    embedUrl = `https://maps.google.com/maps?q=loc:${parsed.lat},${parsed.lng}&hl=en&z=16&output=embed`;
  } else {
    embedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(office.full)}&hl=en&z=15&output=embed`;
  }

  let openUrl: string;
  if (customLink) {
    openUrl = customLink;
  } else if (parsed) {
    openUrl = `https://www.google.com/maps/search/?api=1&query=${parsed.lat},${parsed.lng}`;
  } else {
    openUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(office.full)}`;
  }

  return {
    embedUrl,
    openUrl,
    lat: parsed?.lat ?? office.lat,
    lng: parsed?.lng ?? office.lng,
  };
}
