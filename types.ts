export enum Difficulty {
  Easy = 'Easy',
  Medium = 'Medium',
  Hard = 'Hard'
}

export interface Problem {
  id: string;
  title: string;
  difficulty: Difficulty;
  pattern: string; // e.g., "Two Pointers", "Sliding Window"
  leetcodeId?: number;
}

export interface DayPlan {
  day: number;
  topic: string;
  description: string;
  problems: Problem[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}

export type AIMode = 'explain' | 'hint' | 'solution' | 'topic_guide';