import styles from './ScoreDisplay.module.css'

interface Props {
  score: number
  streak: number
}

export function ScoreDisplay({ score, streak }: Props) {
  const multiplier = streak >= 5 ? 3 : streak >= 3 ? 2 : 1

  return (
    <div className={styles.container}>
      <div className={styles.score}>
        <span className={styles.scoreValue}>{score}</span>
        <span className={styles.scoreLabel}>pts</span>
      </div>
      {streak >= 3 && (
        <div className={`${styles.streak} ${multiplier === 3 ? styles.hot : styles.warm}`}>
          🔥 {streak} streak · {multiplier}×
        </div>
      )}
    </div>
  )
}
