import styles from './AnswerOption.module.css'

type AnswerState = 'default' | 'selected-correct' | 'selected-wrong' | 'reveal-correct' | 'disabled'

interface Props {
  index: number
  text: string
  state: AnswerState
  onClick: () => void
}

const LABELS = ['A', 'B', 'C', 'D']

export function AnswerOption({ index, text, state, onClick }: Props) {
  const isInteractive = state === 'default'

  return (
    <button
      className={`
        ${styles.option}
        ${styles[state]}
        ${state === 'selected-correct' ? 'animate-correct' : ''}
        ${state === 'selected-wrong'   ? 'animate-wrong'   : ''}
      `}
      onClick={isInteractive ? onClick : undefined}
      disabled={!isInteractive}
      aria-label={`Answer ${LABELS[index]}: ${text}`}
    >
      <span className={styles.label}>{LABELS[index]}</span>
      <span className={styles.text}>{text}</span>
    </button>
  )
}
