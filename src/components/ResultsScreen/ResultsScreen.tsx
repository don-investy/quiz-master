import type { AnswerRecord, Difficulty } from '../../types'
import { calcAccuracy, calcTotalTime } from '../../utils/scoring'
import styles from './ResultsScreen.module.css'

interface Props {
  answers: AnswerRecord[]
  score: number
  quizStartTime: number
  difficulty: Difficulty
  onRestart: () => void
}

export function ResultsScreen({ answers, score, quizStartTime, difficulty, onRestart }: Props) {
  const accuracy = calcAccuracy(answers)
  const totalTime = calcTotalTime(quizStartTime)
  const correctCount = answers.filter((a) => a.correct).length
  const totalQuestions = answers.length

  const grade =
    accuracy >= 90 ? { label: 'Outstanding!', color: '#a78bfa' } :
    accuracy >= 70 ? { label: 'Well Done!',   color: '#22c55e' } :
    accuracy >= 50 ? { label: 'Good Try!',    color: '#f59e0b' } :
                     { label: 'Keep Practicing', color: '#ef4444' }

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <div className={styles.header}>
        <h1 className={styles.grade} style={{ color: grade.color }}>{grade.label}</h1>
        <p className={styles.difficulty}>{difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} mode</p>
      </div>

      <div className={styles.statsGrid}>
        <div className={styles.stat}>
          <span className={styles.statValue}>{score}</span>
          <span className={styles.statLabel}>Final Score</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{accuracy}%</span>
          <span className={styles.statLabel}>Accuracy</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{correctCount}/{totalQuestions}</span>
          <span className={styles.statLabel}>Correct</span>
        </div>
        <div className={styles.stat}>
          <span className={styles.statValue}>{totalTime}s</span>
          <span className={styles.statLabel}>Total Time</span>
        </div>
      </div>

      <div className={styles.breakdown}>
        <h2 className={styles.breakdownTitle}>Answer Breakdown</h2>
        {answers.map((answer, i) => (
          <div
            key={i}
            className={`${styles.answerRow} ${answer.correct ? styles.correct : styles.wrong}`}
          >
            <span className={styles.answerNum}>Q{i + 1}</span>
            <span className={styles.answerStatus}>{answer.correct ? '✓' : answer.selectedIndex === null ? '⏱' : '✗'}</span>
            <span className={styles.answerPts}>+{answer.pointsEarned} pts</span>
            <span className={styles.answerTime}>{answer.timeTaken}s</span>
          </div>
        ))}
      </div>

      <button className={styles.restartBtn} onClick={onRestart}>
        Play Again
      </button>
    </div>
  )
}
