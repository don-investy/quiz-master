import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useQuiz } from '../hooks/useQuiz'

describe('useQuiz', () => {
  it('starts in start phase', () => {
    const { result } = renderHook(() => useQuiz())
    expect(result.current.state.phase).toBe('start')
  })

  it('transitions to playing phase on startGame', () => {
    const { result } = renderHook(() => useQuiz())
    act(() => { result.current.actions.startGame('medium') })
    expect(result.current.state.phase).toBe('playing')
    expect(result.current.state.difficulty).toBe('medium')
    expect(result.current.state.questions.length).toBe(10)
    expect(result.current.state.currentIndex).toBe(0)
    expect(result.current.state.score).toBe(0)
    expect(result.current.state.streak).toBe(0)
  })

  it('locks answer after first selection (double-click guard)', () => {
    const { result } = renderHook(() => useQuiz())
    act(() => { result.current.actions.startGame('medium') })
    const correctIndex = result.current.state.questions[0].correctIndex
    act(() => { result.current.actions.submitAnswer(correctIndex) })
    const scoreBefore = result.current.state.score
    act(() => { result.current.actions.submitAnswer(correctIndex) }) // second click
    expect(result.current.state.score).toBe(scoreBefore) // no double score
  })

  it('awards 100 points for correct answer with no streak', () => {
    const { result } = renderHook(() => useQuiz())
    act(() => { result.current.actions.startGame('medium') })
    const correctIndex = result.current.state.questions[0].correctIndex
    act(() => { result.current.actions.submitAnswer(correctIndex) })
    expect(result.current.state.score).toBe(100)
    expect(result.current.state.streak).toBe(1)
    expect(result.current.state.isAnswered).toBe(true)
  })

  it('awards 0 points and resets streak for wrong answer', () => {
    const { result } = renderHook(() => useQuiz())
    act(() => { result.current.actions.startGame('medium') })
    const correctIndex = result.current.state.questions[0].correctIndex
    const wrongIndex = (correctIndex + 1) % 4
    act(() => { result.current.actions.submitAnswer(wrongIndex) })
    expect(result.current.state.score).toBe(0)
    expect(result.current.state.streak).toBe(0)
  })

  it('handles timeout: marks incorrect, resets streak', () => {
    const { result } = renderHook(() => useQuiz())
    act(() => { result.current.actions.startGame('medium') })
    // get a streak of 1 first
    const q0correct = result.current.state.questions[0].correctIndex
    act(() => { result.current.actions.submitAnswer(q0correct) })
    act(() => { result.current.actions.nextQuestion() })
    expect(result.current.state.streak).toBe(1)
    // now timeout on question 2
    act(() => { result.current.actions.handleTimeout() })
    expect(result.current.state.streak).toBe(0)
    expect(result.current.state.isAnswered).toBe(true)
  })

  it('advances to next question on nextQuestion', () => {
    const { result } = renderHook(() => useQuiz())
    act(() => { result.current.actions.startGame('medium') })
    act(() => { result.current.actions.submitAnswer(0) })
    act(() => { result.current.actions.nextQuestion() })
    expect(result.current.state.currentIndex).toBe(1)
    expect(result.current.state.isAnswered).toBe(false)
  })

  it('transitions to results phase after last question', () => {
    const { result } = renderHook(() => useQuiz())
    act(() => { result.current.actions.startGame('medium') })
    const questions = result.current.state.questions
    for (let i = 0; i < questions.length; i++) {
      act(() => { result.current.actions.submitAnswer(0) })
      act(() => { result.current.actions.nextQuestion() })
    }
    expect(result.current.state.phase).toBe('results')
  })

  it('fully resets state on restartGame', () => {
    const { result } = renderHook(() => useQuiz())
    act(() => { result.current.actions.startGame('hard') })
    act(() => { result.current.actions.submitAnswer(0) })
    act(() => { result.current.actions.restartGame() })
    expect(result.current.state.phase).toBe('start')
    expect(result.current.state.score).toBe(0)
    expect(result.current.state.streak).toBe(0)
    expect(result.current.state.answers).toHaveLength(0)
    expect(result.current.state.currentIndex).toBe(0)
  })

  it('applies 2x multiplier at streak 3', () => {
    const { result } = renderHook(() => useQuiz())
    act(() => { result.current.actions.startGame('medium') })
    // Answer 3 correct to reach streak=3
    for (let i = 0; i < 3; i++) {
      const idx = result.current.state.questions[result.current.state.currentIndex].correctIndex
      act(() => { result.current.actions.submitAnswer(idx) })
      act(() => { result.current.actions.nextQuestion() })
    }
    // streak is now 3; 4th correct answer should use 2x multiplier = 200 pts
    const scoreBefore = result.current.state.score
    const idx3 = result.current.state.questions[result.current.state.currentIndex].correctIndex
    act(() => { result.current.actions.submitAnswer(idx3) })
    expect(result.current.state.score).toBe(scoreBefore + 200)
  })
})
