import { useReducer, useCallback } from 'react';
import {
  type GamePhase,
  type Difficulty,
  type QuizState,
  type AnswerRecord,
  TIMER_SECONDS,
  QUESTIONS_PER_GAME,
} from '../types';
import { pickQuestions } from '../data/questions';
import { calcStreakMultiplier, calcPoints } from '../utils/scoring';

type Action =
  | { type: 'START_GAME'; difficulty: Difficulty }
  | { type: 'SUBMIT_ANSWER'; selectedIndex: number }
  | { type: 'HANDLE_TIMEOUT' }
  | { type: 'NEXT_QUESTION' }
  | { type: 'RESTART_GAME' };

function createInitialState(): QuizState {
  return {
    phase: 'start',
    difficulty: 'medium',
    questions: [],
    currentIndex: 0,
    answers: [],
    score: 0,
    streak: 0,
    isAnswered: false,
    quizStartTime: 0,
    questionStartTime: 0,
  };
}

function reducer(state: QuizState, action: Action): QuizState {
  switch (action.type) {
    case 'START_GAME': {
      const questions = pickQuestions(QUESTIONS_PER_GAME);
      const now = Date.now();
      return {
        ...createInitialState(),
        phase: 'playing',
        difficulty: action.difficulty,
        questions,
        quizStartTime: now,
        questionStartTime: now,
      };
    }

    case 'SUBMIT_ANSWER': {
      // Double-click guard
      if (state.isAnswered) return state;
      const question = state.questions[state.currentIndex];
      const correct = action.selectedIndex === question.correctIndex;
      const multiplier = calcStreakMultiplier(state.streak);
      const pointsEarned = calcPoints(correct, multiplier);
      const newStreak = correct ? state.streak + 1 : 0;
      const timeTaken = Math.round((Date.now() - state.questionStartTime) / 1000);

      const record: AnswerRecord = {
        questionId: question.id,
        selectedIndex: action.selectedIndex,
        correct,
        timeTaken,
        pointsEarned,
      };

      return {
        ...state,
        isAnswered: true,
        score: state.score + pointsEarned,
        streak: newStreak,
        answers: [...state.answers, record],
      };
    }

    case 'HANDLE_TIMEOUT': {
      if (state.isAnswered) return state;
      const question = state.questions[state.currentIndex];
      const record: AnswerRecord = {
        questionId: question.id,
        selectedIndex: null,
        correct: false,
        timeTaken: TIMER_SECONDS[state.difficulty],
        pointsEarned: 0,
      };
      return {
        ...state,
        isAnswered: true,
        streak: 0,
        answers: [...state.answers, record],
      };
    }

    case 'NEXT_QUESTION': {
      const nextIndex = state.currentIndex + 1;
      if (nextIndex >= state.questions.length) {
        return { ...state, phase: 'results' };
      }
      return {
        ...state,
        currentIndex: nextIndex,
        isAnswered: false,
        questionStartTime: Date.now(),
      };
    }

    case 'RESTART_GAME': {
      return createInitialState();
    }

    default:
      return state;
  }
}

export interface QuizActions {
  startGame: (difficulty: Difficulty) => void;
  submitAnswer: (selectedIndex: number) => void;
  handleTimeout: () => void;
  nextQuestion: () => void;
  restartGame: () => void;
}

export interface UseQuizResult {
  state: QuizState;
  actions: QuizActions;
}

export function useQuiz(): UseQuizResult {
  const [state, dispatch] = useReducer(reducer, createInitialState());

  const startGame = useCallback((difficulty: Difficulty) => {
    dispatch({ type: 'START_GAME', difficulty });
  }, []);

  const submitAnswer = useCallback((selectedIndex: number) => {
    dispatch({ type: 'SUBMIT_ANSWER', selectedIndex });
  }, []);

  const handleTimeout = useCallback(() => {
    dispatch({ type: 'HANDLE_TIMEOUT' });
  }, []);

  const nextQuestion = useCallback(() => {
    dispatch({ type: 'NEXT_QUESTION' });
  }, []);

  const restartGame = useCallback(() => {
    dispatch({ type: 'RESTART_GAME' });
  }, []);

  return {
    state,
    actions: { startGame, submitAnswer, handleTimeout, nextQuestion, restartGame },
  };
}
