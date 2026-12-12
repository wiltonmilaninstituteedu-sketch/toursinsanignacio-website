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
