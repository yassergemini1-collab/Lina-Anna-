export interface Product {
  id: string;
  name: string;
  description: string;
  category: 'Haute Couture' | 'Pret-A-Porter' | 'Accessoire';
  price: string;
  image: string;
  designerNote: string;
  collaborations?: string[];
  likes: number;
  sizes: string[];
}

export interface Service {
  id: string;
  category: 'aesthetic' | 'photography';
  title: string;
  description: string;
  price: string;
  features: string[];
  image: string;
  quote: string;
}

export interface Atelier {
  id: string;
  city: string;
  country: string;
  address: string;
  phone: string;
  timezoneOffset: number; // For active native clock rendering
  description: string;
  studioPhotographyCap: string;
  image: string;
}

export interface Maison {
  id: string;
  name: string;
  history: string;
  collaborationNotes: string;
  headquarters: string;
  founded: string;
  image: string;
  emblemColor: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  readTime: string;
  date: string;
  category: 'Tutorial' | 'Trend' | 'Behind The Scenes';
  author: string;
  image: string;
  views: number;
  likes: number;
}

export interface InstagramPost {
  id: string;
  type: 'image' | 'video' | 'story';
  mediaUrl: string;
  caption: string;
  likes: number;
  commentsCount: number;
  isLiked?: boolean;
}
