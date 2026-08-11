export const WHATSAPP_LINK = "https://chat.whatsapp.com/IMmBLqN29PP2cdN3MvWQSv?mode=gi_t";

export interface FeatureCard {
  id: string;
  icon: string;
  title: string;
  description: string;
  badge?: string;
  exampleText?: string;
}

export interface WhoCanJoinItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface FlowStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  color: string;
}

export interface CommunityMessage {
  id: string;
  sender: string;
  role: string;
  avatarBg: string;
  time: string;
  topic: 'thumbnail' | 'analytics' | 'idea' | 'discussion';
  message: string;
  repliesCount: number;
}

export interface FaqItem {
  question: string;
  answer: string;
}
