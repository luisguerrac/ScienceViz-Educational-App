
export type Level = 'Middle School' | 'High School' | 'University';
export type Language = 'English' | 'Spanish' | 'Portuguese';
export type Subject = 'Biology' | 'Chemistry' | 'Physics';

export interface Concept {
  id: string;
  name: string;
  subject: Subject;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  simulationType: 'molecular' | 'atomic' | 'photosynthesis' | 'dna' | 'ecosystem';
}

export interface UserState {
  level: Level;
  language: Language;
  progress: Record<string, number>; // conceptId -> mastery %
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
