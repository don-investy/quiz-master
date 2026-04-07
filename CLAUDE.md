# Quiz Web App

## Project Overview
React + TypeScript quiz app. One question at a time, 15s timer, streak bonuses.

## Tech Stack
- React 18 + TypeScript 5 + Vite 5
- Vitest + @testing-library/react for tests
- CSS Modules for component styles

## Commands
- `npm run dev`   — start dev server
- `npm test`      — run all tests once
- `npm run test:watch` — run tests in watch mode
- `npm run build` — production build

## Coding Conventions
- NEVER call setInterval/setTimeout directly in a component — use useTimer
- ALWAYS clear timers in useEffect cleanup
- isAnswered flag MUST be checked before processing any answer
- localStorage reads MUST be wrapped in try/catch
- No answer can be submitted after isAnswered === true (double-click guard)
- Strict equality (===), never loose (==)
- Single quotes, no semicolons (Prettier)
- Do not add dependencies without asking

## State Machine
GamePhase: 'start' → 'playing' → 'results' → 'start' (restart)

## Scoring
- Correct: 100 pts × multiplier
- streak ≥ 3: 2× multiplier
- streak ≥ 5: 3× multiplier
- Timeout or wrong: 0 pts, streak resets

## Verification
1. `npm test` — all tests must pass
2. `npm run lint` — no errors

## Note on test script
The `npm test` script uses `--passWithNoTests` during scaffolding. Remove this flag once the first test file lands (Task 6).