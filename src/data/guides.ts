export interface GuideArticle {
  displayOrder?: number;
  slug: string;
  title: string;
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
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
}

const guideModules = import.meta.glob<{ default: GuideArticle }>('../cms/guides/*.json', { eager: true });

export const TRAVEL_GUIDES: GuideArticle[] = Object.values(guideModules)
  .map((mod) => {
    const raw = mod.default;
    return {
      ...raw,
      sections: (raw.sections || []).map((sec) => ({
        ...sec,
        paragraphs: sec.paragraphs || [],
        bullets: sec.bullets?.length ? sec.bullets : undefined,
      })),
    };
  })
  .sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));
