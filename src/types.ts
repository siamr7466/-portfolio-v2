export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface SocialLink {
  label: string;
  url: string;
}

export interface SiteConfig {
  name: string;
  role: string;
  heroHighlight: string;
  bio: string;
  aboutText: string;
  email: string;
  location: string;
  availableForHire: boolean;
  socialLinks: SocialLink[];
}

export interface ContactFormData {
  name: string;
  email: string;
  message: string;
}
