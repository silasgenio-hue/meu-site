import { ReactNode } from 'react';

export interface FeatureProps {
  icon: ReactNode;
  title: string;
  description: string;
}

export interface TestimonialProps {
  name: string;
  role: string;
  content: string;
  avatarUrl: string;
}

export interface FaqItemProps {
  question: string;
  answer: string;
}

export interface BonusProps {
  title: string;
  description: string;
  valueLabel: string;
}