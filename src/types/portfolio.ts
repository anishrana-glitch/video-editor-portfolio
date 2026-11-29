export type ProjectCategory =
  | 'Short-Form'
  | 'YouTube'
  | 'Commercial'
  | 'Motion Graphics'
  | 'Cinematic';

export type FilterCategory = 'All Work' | ProjectCategory;

export type AspectRatio = '16:9' | '9:16' | '4:5' | '1:1' | '2.39:1';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  thumbnail: string;
  video: string;
  description?: string;
  aspectRatio: AspectRatio;
  displayRotation?: 0 | 90 | -90 | 180;
  duration?: string;
  featured?: boolean;
  year?: string;
  role?: string;
  tools?: string[];
}

export interface AboutHighlight {
  primary: string;
  secondary: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  organizationUrl?: string;
  organizationHandle?: string;
  period: string;
  bullets: string[];
}

export interface ContactLinkItem {
  id: 'email' | 'instagram' | 'whatsapp' | 'drive';
  label: string;
  displayValue: string;
  href: string;
  isExternal?: boolean;
}
