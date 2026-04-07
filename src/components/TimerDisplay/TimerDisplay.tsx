import styles from './TimerDisplay.module.css'

interface Props {
  timeLeft: number
  duration: number
  isAnswered: boolean
}

export function TimerDisplay({ timeLeft, duration, isAnswered }: Props) {
  const fraction = timeLeft / duration
  const isWarning = timeLeft <= 5 && !isAnswered
  const isDanger  = timeLeft <= 3 && !isAnswered

  // SVG arc for circular progress
  const radius = 22
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference * (1 - fraction)

  return (
    <div className={`${styles.container} ${isWarning ? styles.warning : ''} ${isDanger ? styles.danger : ''}`}>
      <svg width="60" height="60" viewBox="0 0 60 60">
        {/* Background track */}
        <circle
          cx="30" cy="30" r={radius}
          fill="none"
          stroke="var(--color-surface-2)"
          strokeWidth="4"
        />
        {/* Progress arc */}
        <circle
          cx="30" cy="30" r={radius}
          fill="none"
          stroke={isDanger ? 'var(--color-wrong)' : isWarning ? '#f59e0b' : 'var(--color-primary)'}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          transform="rotate(-90 30 30)"
          style={{ transition: 'stroke-dashoffset 0.9s linear, stroke 0.3s ease' }}
        />
        <text
          x="30" y="35"
          textAnchor="middle"
          fill="var(--color-text)"
          fontSize="16"
          fontWeight="700"
          fontFamily="inherit"
        >
          {isAnswered ? '–' : timeLeft}
        </text>
      </svg>
    </div>
  )
}
