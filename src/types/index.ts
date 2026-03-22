export interface Message {
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string; // The text of the correct answer
  explanation: string;
}

export interface QuizResponse {
  questions: QuizQuestion[];
}

export type Subject = 'math' | 'science' | 'english' | 'history' | 'biology' | 'chemistry' | 'physics' | 'literature' | 'government' | 'economics' | 'geography' | 'art' | 'general knowledge';