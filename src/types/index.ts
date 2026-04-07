export type Difficulty = 'easy' | 'medium' | 'hard';

export const TIMER_SECONDS: Record<Difficulty, number> = {
  easy: 20,
  medium: 15,
  hard: 10,
};

export const QUESTIONS_PER_GAME = 10;

export interface Question {
  id: number;
  category: string;
  text: string;
  options: string[];      // exactly 4 items, index 0–3
  correctIndex: number;   // which index is correct
  difficulty: Difficulty;
}

export interface AnswerRecord {
  questionId: number;
  selectedIndex: number | null;  // null means timed out
  correct: boolean;
  timeTaken: number;             // seconds since question appeared
  pointsEarned: number;
}

export type GamePhase = 'start' | 'playing' | 'results';

export interface QuizState {
  phase: GamePhase;
  difficulty: Difficulty;
  questions: Question[];
  currentIndex: number;
  answers: AnswerRecord[];
  score: number;
  streak: number;
  isAnswered: boolean;
  quizStartTime: number;
  questionStartTime: number;
}

export interface GameResults {
  score: number;
  accuracy: number;       // 0–100
  totalTimeSeconds: number;
  totalQuestions: number;
  correctCount: number;
  difficulty: Difficulty;
}
