export interface ImageAsset {
  src: string;
  alt: string;
}

export type PortfolioCategoryId = 'food' | 'beauty' | 'business' | 'photo';

export interface PortfolioCategory {
  id: PortfolioCategoryId | 'all';
  label: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: PortfolioCategoryId;
  client: string;
  description: string;
  cover: ImageAsset;
  /** Link al Reel Instagram pubblico */
  reelUrl?: string;
  /** Percorso di un video MP4 locale, es. /videos/progetto.mp4 */
  localVideo?: string;
  /** Fotografie aggiuntive del progetto */
  gallery?: ImageAsset[];
}

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  image: ImageAsset;
}

export interface MethodStep {
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
}

export interface Collaboration {
  id: string;
  name: string;
  /** Eventuale percorso del logo, es. /images/logos/brand.svg */
  logo?: string;
}
