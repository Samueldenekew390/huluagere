export type Language = 'en' | 'am' | 'om' | 'ti' | 'ar';

export type PageView = 
  | 'home' 
  | 'about' 
  | 'legal-services' 
  | 'business' 
  | 'emigration' 
  | 'translation' 
  | 'document-services' 
  | 'team' 
  | 'resources' 
  | 'faq' 
  | 'book' 
  | 'request-service' 
  | 'contact' 
  | 'privacy' 
  | 'terms'
  | 'admin';

export interface HeroSlide {
  id: string;
  image: string;
  title: Record<Language, string>;
  subtitle: Record<Language, string>;
  buttonText: Record<Language, string>;
  buttonLink: PageView;
  active: boolean;
  order: number;
}

export interface Booking {
  id: string;
  clientName: string;
  phone: string;
  email: string;
  service: string;
  preferredDate: string;
  preferredTime: string;
  consultationType: 'In Person' | 'Online' | 'Phone';
  description: string;
  status: 'New' | 'Contacted' | 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface ServiceRequest {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  country: string;
  service: string;
  sourceLang: string;
  targetLang: string;
  description: string;
  fileName?: string;
  fileDataUrl?: string;
  status: 'New' | 'Under Review' | 'In Progress' | 'Completed' | 'Rejected';
  createdAt: string;
}

export interface HomePost {
  id: string;
  title: Record<Language, string>;
  content: Record<Language, string>;
  category: 'Announcement' | 'Legal Guide' | 'Notice' | 'Document';
  documentUrl?: string;
  documentName?: string;
  imageName?: string;
  publishDate: string;
  isPublished: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  position: Record<Language, string>;
  title: string;
  practiceArea: Record<Language, string>;
  languages: string[];
  bio: Record<Language, string>;
  photoUrl: string;
  active: boolean;
}

export interface FAQItem {
  id: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
  category: 'general' | 'legal' | 'translation' | 'emigration' | 'business';
  isPublished: boolean;
}

export interface SiteSettings {
  phone: string;
  email: string;
  telegramUser: string;
  telegramPage: string;
  facebook: string;
  whatsapp: string;
  officeNote: Record<Language, string>;
  workingHours: Record<Language, string>;
}

export interface UserAuth {
  uid: string;
  email: string;
  isAdmin: boolean;
}
