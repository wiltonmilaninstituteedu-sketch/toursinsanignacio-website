import settingsData from '../cms/settings.json';
import teamData from '../cms/team.json';
import reviewsData from '../cms/reviews.json';
import pageHeadersData from '../cms/page-headers.json';

export const SITE = settingsData;
export const PAGE_HEADERS = pageHeadersData;
export const FOUNDERS = teamData.founders;
export const EXTENDED_GUIDES = teamData.extendedGuides;
export const VERIFIED_REVIEWS = reviewsData;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
