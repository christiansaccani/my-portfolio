export type ProjectCategory = 'Web Development' | 'Business Automation';

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  highlights: string[];
  categories: ProjectCategory[];
  problemSolved: string;
  results: string;
  links: {
    demo: string;
    caseStudy?: string;
  };
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  capabilities: string[];
  hasChatbotCta?: boolean;
}

export interface ValueBenefit {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface ApproachStep {
  step: string;
  title: string;
  description: string;
  icon: string;
}

export interface PartnershipOption {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  client: string;
  quote: string;
  services: string;
  projectUrl: string;
}
