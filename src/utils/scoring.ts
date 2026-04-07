import type { AnswerRecord } from '../types';

/** Returns the score multiplier for the current streak count */
export function calcStreakMultiplier(streak: number): number {
  if (streak >= 5) return 3;
  if (streak >= 3) return 2;
  return 1;
}

/** Returns points earned for a single answer */
export function calcPoints(correct: boolean, multiplier: number): number {
  if (!correct) return 0;
  return 100 * multiplier;
}

/** Returns accuracy as a 0–100 integer percentage */
export function calcAccuracy(answers: AnswerRecord[]): number {
  if (answers.length === 0) return 0;
  const correct = answers.filter((a) => a.correct).length;
  return Math.round((correct / answers.length) * 100);
}

/** Returns total elapsed seconds since quizStartTime */
export function calcTotalTime(quizStartTime: number): number {
  return Math.round((Date.now() - quizStartTime) / 1000);
}
