// CMS Data Structure Definitions
// Designed for seamless transition to Payload CMS (REST/GraphQL)

export interface Project {
  id: string;
  name: string;
  logo: string;    // URL or Icon identifier
  imageUrl?: string; // Rich image for list views
  description: string;
  publishDate: string;
  tags: string[];
  trialUrl?: string;
  detailImages?: string[];
  detailVideoUrl?: string;
}

export interface TimelineItem {
  id: string;
  projectId: string; // References Project.id
  logo: string;
  date: string;
  description: string;
}

export interface Solution {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  problem: string;   // Problem-oriented structure
  features: string[];
  relatedProjectIds: string[]; // References Project.id
}

export interface CaseStudy {
  id: string;
  clientName: string;
  logo: string;
  imageUrl?: string;
  industry: string;
  problem: string;
  solution: string;
  resultMetrics: {
    value: string;
    label: string;
    isUp: boolean; // true = positive growth (UP arrow), false = cost reduction (DOWN arrow)
  }[];
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
}

export interface ProcessStep {
  id: string;
  icon: string;
  title: string;
  titleZh: string;
  description: string;
}

export interface AboutStrength {
  id: string;
  icon: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  address: string;
}

export interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: string;
  qrCodeUrl?: string;
  hoverColor: string;
}

export interface FooterLinkGroup {
  title: string;
  links: { name: string; url: string }[];
}
