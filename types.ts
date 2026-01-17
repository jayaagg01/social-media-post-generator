
export type Platform = 'Instagram' | 'Twitter' | 'LinkedIn' | 'Facebook' | 'TikTok';

export interface PostRequest {
  productName: string;
  description: string;
  tone: string;
  platforms: Platform[];
  targetAudience: string;
}

export interface GeneratedPost {
  platform: Platform;
  content: string;
  hashtags: string[];
  imagePrompt: string;
}

export interface ApiResponse {
  posts: GeneratedPost[];
}

export enum Tone {
  PROFESSIONAL = 'Professional',
  HUMOROUS = 'Humorous',
  ENTHUSIASTIC = 'Enthusiastic',
  MINIMALIST = 'Minimalist',
  LUXURY = 'Luxury',
  URGENT = 'Urgent'
}
