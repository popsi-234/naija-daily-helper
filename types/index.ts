export interface Tool {
  id: string;
  name: string;
  description: string;
  category: string;
  icon: string;
  color: string;
  isNew?: boolean;
  isPopular?: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  location: string;
  content: string;
  rating: number;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export interface Stat {
  value: string;
  label: string;
  description: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export interface Value {
  icon: string;
  title: string;
  description: string;
}

export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  createdAt?: Date;
}

export interface ToolUsage {
  id?: string;
  userId: string;
  toolName: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export interface SavedData {
  id?: string;
  userId: string;
  type: string;
  data: Record<string, any>;
  createdAt: Date;
}
