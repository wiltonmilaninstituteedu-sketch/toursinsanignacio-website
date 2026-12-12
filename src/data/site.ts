import settingsData from '../cms/settings.json';
import teamData from '../cms/team.json';
import reviewsData from '../cms/reviews.json';

export const SITE = settingsData;
export const FOUNDERS = teamData.founders;
export const EXTENDED_GUIDES = teamData.extendedGuides;
export const VERIFIED_REVIEWS = reviewsData;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
