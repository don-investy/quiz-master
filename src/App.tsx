import { useQuiz } from './hooks/useQuiz'
import { useTimer } from './hooks/useTimer'
import { StartScreen } from './components/StartScreen/StartScreen'
import { QuestionCard } from './components/QuestionCard/QuestionCard'
import { ResultsScreen } from './components/ResultsScreen/ResultsScreen'
import { TIMER_SECONDS } from './types'

export default function App() {
  const { state, actions } = useQuiz()

  const timerDuration = TIMER_SECONDS[state.difficulty]

  const { timeLeft } = useTimer(
    timerDuration,
    state.phase === 'playing' && !state.isAnswered,
    actions.handleTimeout
  )

  if (state.phase === 'start') {
    return <StartScreen onStart={actions.startGame} />
  }

  if (state.phase === 'results') {
    return (
      <ResultsScreen
        answers={state.answers}
        score={state.score}
        quizStartTime={state.quizStartTime}
        difficulty={state.difficulty}
        onRestart={actions.restartGame}
      />
    )
  }

  const currentQuestion = state.questions[state.currentIndex]

  return (
    <QuestionCard
      question={currentQuestion}
      questionNumber={state.currentIndex + 1}
      totalQuestions={state.questions.length}
      timeLeft={timeLeft}
      timerDuration={timerDuration}
      score={state.score}
      streak={state.streak}
      isAnswered={state.isAnswered}
      answers={state.answers}
      onAnswer={actions.submitAnswer}
      onNext={actions.nextQuestion}
    />
  )
}
