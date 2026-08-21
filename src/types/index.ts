export type Locale = 'ar' | 'en';
export type Theme = 'dark' | 'light';

export interface LocalizedString {
  ar: string;
  en: string;
}

export interface LocalizedArray {
  ar: string[];
  en: string[];
}

export interface Service {
  id: string;
  slug: string;
  title: LocalizedString;
  shortDescription: LocalizedString;
  fullDescription: LocalizedString;
  iconName: 'waves' | 'droplets' | 'cpu' | 'wrench' | 'trees' | 'truck';
  image: string;
  features: LocalizedArray;
  featured: boolean;
  order: number;
}

export type ProjectCategory = 'pools' | 'fountains' | 'mechanical' | 'contracting' | 'maintenance';

export interface Project {
  id: string;
  title: LocalizedString;
  category: ProjectCategory;
  location?: LocalizedString;
  role: LocalizedString;
  description: LocalizedString;
  coverImage: string;
  gallery: string[];
  featured: boolean;
  attributionNote?: LocalizedString;
}

export interface BeforeAfterCase {
  id: string;
  title: LocalizedString;
  category: LocalizedString;
  location?: LocalizedString;
  description: LocalizedString;
  beforeImages: string[];
  afterImages: string[];
  featured: boolean;
  highlights: LocalizedArray;
}

export interface LandmarkExperience {
  id: string;
  name: LocalizedString;
  location: LocalizedString;
  role: LocalizedString;
  scope: LocalizedString;
  featured: boolean;
}

export interface ProcessStep {
  step: number;
  title: LocalizedString;
  description: LocalizedString;
  details: LocalizedArray;
}

export interface SiteConfig {
  name: LocalizedString;
  roleTitle: LocalizedString;
  metaDescription: LocalizedString;
  experienceYears: number;
  whatsapp: {
    primary: {
      raw: string;
      formatted: string;
      label: LocalizedString;
    };
    secondary: {
      raw: string;
      formatted: string;
      label: LocalizedString;
    };
  };
  contact: {
    market: LocalizedString;
    availability: LocalizedString;
  };
}
