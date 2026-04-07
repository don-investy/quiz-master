# Quiz Master

A fast-paced trivia quiz web app built with React, TypeScript, and Vite. Answer one question at a time against a countdown timer, build streaks for bonus multipliers, and track your score across 10 questions.

## Features

- **10 questions per game** across three difficulty levels: Easy, Medium, Hard
- **Countdown timer** per question — 20s (Easy) / 15s (Medium) / 10s (Hard)
- **Streak bonuses** — 3× streak = 2× multiplier, 5× streak = 3× multiplier
- **Score display** with real-time multiplier indicator
- **Results screen** showing score, accuracy, and total time
- **Double-click guard** — answer is locked in immediately, no re-submission

## Tech Stack

- React 19 + TypeScript + Vite
- CSS Modules for component styles
- Vitest + @testing-library/react for unit tests

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm test` | Run all tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run lint` | Run ESLint |

## Scoring

| Condition | Points |
|---|---|
| Correct answer | 100 × multiplier |
| Streak ≥ 3 | 2× multiplier |
| Streak ≥ 5 | 3× multiplier |
| Wrong or timeout | 0 pts, streak resets |

## Project Structure

```
src/
  components/       # UI components (AnswerOption, QuestionCard, TimerDisplay, …)
  data/             # Question bank
  hooks/            # useQuiz, useTimer
  types/            # Shared TypeScript types
  utils/            # Pure scoring helpers
  __tests__/        # Unit tests
```
