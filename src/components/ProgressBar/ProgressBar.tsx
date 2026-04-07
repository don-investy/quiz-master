import styles from './ProgressBar.module.css'

interface Props {
  current: number    // 1-based question number
  total: number
}

export function ProgressBar({ current, total }: Props) {
  const percentage = ((current - 1) / total) * 100

  return (
    <div className={styles.container}>
      <span className={styles.label}>Question {current} of {total}</span>
      <div className={styles.track}>
        <div
          className={styles.fill}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
