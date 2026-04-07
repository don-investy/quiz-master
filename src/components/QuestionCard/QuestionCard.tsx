import type { Question, AnswerRecord } from '../../types'
import { AnswerOption } from '../AnswerOption/AnswerOption'
import { TimerDisplay } from '../TimerDisplay/TimerDisplay'
import { ProgressBar } from '../ProgressBar/ProgressBar'
import { ScoreDisplay } from '../ScoreDisplay/ScoreDisplay'
import styles from './QuestionCard.module.css'

interface Props {
  question: Question
  questionNumber: number
  totalQuestions: number
  timeLeft: number
  timerDuration: number
  score: number
  streak: number
  isAnswered: boolean
  answers: AnswerRecord[]
  onAnswer: (index: number) => void
  onNext: () => void
}

export function QuestionCard({
  question,
  questionNumber,
  totalQuestions,
  timeLeft,
  timerDuration,
  score,
  streak,
  isAnswered,
  answers,
  onAnswer,
  onNext,
}: Props) {
  const lastAnswer = answers.find((a) => a.questionId === question.id)

  function getOptionState(index: number) {
    if (!isAnswered) return 'default'
    if (lastAnswer?.selectedIndex === index) {
      return lastAnswer.correct ? 'selected-correct' : 'selected-wrong'
    }
    if (index === question.correctIndex && lastAnswer && !lastAnswer.correct) {
      return 'reveal-correct'
    }
    return 'disabled'
  }

  const isLastQuestion = questionNumber === totalQuestions

  return (
    <div className={`${styles.card} animate-fade-in`}>
      {/* Header row */}
      <div className={styles.header}>
        <ProgressBar current={questionNumber} total={totalQuestions} />
        <ScoreDisplay score={score} streak={streak} />
      </div>

      {/* Timer + category */}
      <div className={styles.meta}>
        <span className={styles.category}>{question.category}</span>
        <TimerDisplay
          timeLeft={timeLeft}
          duration={timerDuration}
          isAnswered={isAnswered}
        />
      </div>

      {/* Question text */}
      <h2 className={styles.question}>{question.text}</h2>

      {/* Answer options */}
      <div className={styles.options}>
        {question.options.map((option, i) => (
          <AnswerOption
            key={i}
            index={i}
            text={option}
            state={getOptionState(i)}
            onClick={() => onAnswer(i)}
          />
        ))}
      </div>

      {/* Next button — only shows after answer */}
      {isAnswered && (
        <button className={styles.nextBtn} onClick={onNext}>
          {isLastQuestion ? 'See Results →' : 'Next Question →'}
        </button>
      )}
    </div>
  )
}
