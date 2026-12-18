import settingsData from '../cms/settings.json';

export interface TourFAQ {
  question: string;
  answer: string;
}

export interface PriceTier {
  label: string;
  guests: string;
  perPersonFrom: number;
  note?: string;
}

export interface TourReview {
  author: string;
  source: string;
  rating: number;
  quote: string;
}

export interface TourExtraPhoto {
  src: string;
  alt: string;
}

export interface TourItem {
  displayOrder?: number;
  slug: string;
  name: string;
  shortTitle: string;
  category: "Maya Ruins" | "Caving & Underworld" | "Waterfalls & Adventure" | "Culture & Birding";
  mostBookedRank?: number;
  isSemiPrivate?: boolean;
  privacyBadge: string;
  privacyNote: string;
  cancellationNote: string;
  startingPriceUsd: number;
  priceInquiryLabel?: string;
  soloNote?: string;
  otaTypicalUsd: number;
  priceTiers: PriceTier[];
  duration: string;
  departureTime: string;
  difficulty: "Easy" | "Moderate" | "Active / Challenging";
  pickupArea: string;
  heroImage: string;
  galleryImages: string[];
  extraPhotos?: TourExtraPhoto[];
  imageAlt: string;
  metaTitle: string;
  metaDescription: string;
  tagline: string;
  overview: string[];
  highlights: string[];
  itinerary: { time: string; title: string; detail: string }[];
  included: string[];
  notIncluded: string[];
  whatToBring: string[];
  faqs: TourFAQ[];
  reviews: TourReview[];
  cardPaymentUrl?: string;
}

const tourModules = import.meta.glob<{ default: TourItem }>('../cms/tours/*.json', { eager: true });

export const FLAGSHIP_TOURS: TourItem[] = Object.values(tourModules)
  .map((mod) => {
    const raw = mod.default;
    return {
      ...raw,
      galleryImages: raw.galleryImages?.length ? raw.galleryImages : [raw.heroImage],
      priceTiers: raw.priceTiers || [],
      overview: raw.overview || [],
      highlights: raw.highlights || [],
      itinerary: raw.itinerary || [],
      included: raw.included || [],
      notIncluded: raw.notIncluded || [],
      whatToBring: raw.whatToBring || [],
      faqs: raw.faqs || [],
      reviews: raw.reviews || [],
      extraPhotos: raw.extraPhotos || [],
    };
  })
  .sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));

export const TOUR_EXTRA_PHOTOS: Record<string, TourExtraPhoto[]> = Object.fromEntries(
  FLAGSHIP_TOURS.map((tour) => [tour.slug, tour.extraPhotos || []])
);

export const BELIZE_ZOO_ADDON = settingsData.belizeZooAddon;
