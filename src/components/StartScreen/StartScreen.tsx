import { useState } from 'react'
import { type Difficulty, TIMER_SECONDS } from '../../types'
import styles from './StartScreen.module.css'

interface Props {
  onStart: (difficulty: Difficulty) => void
}

export function StartScreen({ onStart }: Props) {
  const [selected, setSelected] = useState<Difficulty>('medium')

  const difficulties: Difficulty[] = ['easy', 'medium', 'hard']

  return (
    <div className={`${styles.container} animate-fade-in`}>
      <div className={styles.header}>
        <h1 className={styles.title}>Quiz Master</h1>
        <p className={styles.subtitle}>Test your knowledge. Beat the clock.</p>
      </div>

      <div className={styles.difficultySection}>
        <h2 className={styles.sectionLabel}>Choose Difficulty</h2>
        <div className={styles.difficultyGrid}>
          {difficulties.map((d) => (
            <button
              key={d}
              className={`${styles.difficultyBtn} ${selected === d ? styles.active : ''} ${styles[d]}`}
              onClick={() => setSelected(d)}
            >
              <span className={styles.difficultyName}>{d.charAt(0).toUpperCase() + d.slice(1)}</span>
              <span className={styles.difficultyTime}>{TIMER_SECONDS[d]}s per question</span>
            </button>
          ))}
        </div>
      </div>

      <div className={styles.rules}>
        <p>10 questions · 100 pts each · Streak bonuses up to 3×</p>
      </div>

      <button className={styles.startBtn} onClick={() => onStart(selected)}>
        Start Quiz →
      </button>
    </div>
  )
}
