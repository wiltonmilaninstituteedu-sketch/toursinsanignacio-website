export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  image?: string;
  imageAlt?: string;
  imageCaption?: string;
}

export interface GuideGalleryPhoto {
  src: string;
  alt: string;
}

export interface GuideArticle {
  displayOrder?: number;
  slug: string;
  title: string;
  author?: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  heroImage: string;
  imageAlt: string;
  excerpt: string;
  relatedTourSlug: string;
  relatedTourLabel: string;
  sections: GuideSection[];
  galleryImages?: GuideGalleryPhoto[];
}

const guideModules = import.meta.glob<{ default: GuideArticle }>('../cms/guides/*.json', { eager: true });

export const TRAVEL_GUIDES: GuideArticle[] = Object.values(guideModules)
  .map((mod) => {
    const raw = mod.default;
    return {
      ...raw,
      author: raw.author || 'Classic Maya Adventure Tours Team',
      sections: (raw.sections || []).map((sec) => ({
        ...sec,
        paragraphs: sec.paragraphs || [],
        bullets: sec.bullets?.length ? sec.bullets : undefined,
      })),
      galleryImages: raw.galleryImages || [],
    };
  })
  .sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));
