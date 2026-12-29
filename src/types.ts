export type PortfolioItemCategory = 'Maquiagem' | 'Cabelo & Penteados' | 'Produções completas';
export type PortfolioCategory = 'Todos' | PortfolioItemCategory;

export interface ServiceGroup {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  items: string[];
  highlightTitle: string;
  highlightText: string;
  ctaText: string;
  whatsappMessage: string;
  videoUrl: string;
  altText: string;
}

export interface PortfolioItem {
  id: string;
  category: PortfolioItemCategory;
  categoryLabel: PortfolioItemCategory;
  imageUrl: string;
  altText: string;
}

export interface ExperienceFeature {
  id: string;
  title: string;
  description: string;
}

export interface LocationAddress {
  street: string;
  cityState: string;
  fullAddress: string;
  mapsEmbedUrl: string;
  mapsDirectionsUrl: string;
}

