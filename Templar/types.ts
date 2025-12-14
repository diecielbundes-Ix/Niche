export interface NavItem {
  label: string;
  path: string;
  color: string; // Tailwind color class specific to hover text
  borderColor: string; // Tailwind border color class
}

export interface User {
  id: string;
  email: string;
  name?: string;
  handle?: string;
  bio?: string;
  avatar?: string;
  isCreator: boolean;
  onboardingComplete: boolean;
}

export interface Book {
  id: string;
  title: string;
  authorId: string;
  authorName: string;
  series?: string;
  description: string;
  status: 'In Progress' | 'Completed' | 'Planning' | 'Hiatus' | 'Outlined';
  genre: string[];
  coverImage: string;
  accentColor: 'purple' | 'cyan' | 'pink' | 'green' | 'orange';
}

export interface Chapter {
  id: string;
  bookId: string;
  number: number;
  title: string;
  date: string;
  wordCount: number;
  available: boolean;
  content: string[]; // Array of paragraphs for the story content
}

export interface LoreCategory {
  id: string;
  title: string;
  description: string;
  color: 'purple' | 'cyan' | 'pink' | 'green' | 'orange';
  icon: string;
}