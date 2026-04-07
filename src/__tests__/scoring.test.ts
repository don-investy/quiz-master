import { describe, it, expect } from 'vitest'
import {
  calcStreakMultiplier,
  calcPoints,
  calcAccuracy,
  calcTotalTime,
} from '../utils/scoring'
import { AnswerRecord } from '../types'

describe('calcStreakMultiplier', () => {
  it('returns 1 for streak 0', () => {
    expect(calcStreakMultiplier(0)).toBe(1)
  })
  it('returns 1 for streak 2', () => {
    expect(calcStreakMultiplier(2)).toBe(1)
  })
  it('returns 2 for streak 3', () => {
    expect(calcStreakMultiplier(3)).toBe(2)
  })
  it('returns 2 for streak 4', () => {
    expect(calcStreakMultiplier(4)).toBe(2)
  })
  it('returns 3 for streak 5', () => {
    expect(calcStreakMultiplier(5)).toBe(3)
  })
  it('returns 3 for streak 7', () => {
    expect(calcStreakMultiplier(7)).toBe(3)
  })
})

describe('calcPoints', () => {
  it('returns 0 for incorrect answer', () => {
    expect(calcPoints(false, 1)).toBe(0)
  })
  it('returns 100 for correct with multiplier 1', () => {
    expect(calcPoints(true, 1)).toBe(100)
  })
  it('returns 200 for correct with multiplier 2', () => {
    expect(calcPoints(true, 2)).toBe(200)
  })
  it('returns 300 for correct with multiplier 3', () => {
    expect(calcPoints(true, 3)).toBe(300)
  })
})

describe('calcAccuracy', () => {
  it('returns 0 with no answers', () => {
    expect(calcAccuracy([])).toBe(0)
  })
  it('returns 100 when all correct', () => {
    const answers: AnswerRecord[] = [
      { questionId: 1, selectedIndex: 0, correct: true, timeTaken: 5, pointsEarned: 100 },
      { questionId: 2, selectedIndex: 1, correct: true, timeTaken: 3, pointsEarned: 100 },
    ]
    expect(calcAccuracy(answers)).toBe(100)
  })
  it('returns 50 when half correct', () => {
    const answers: AnswerRecord[] = [
      { questionId: 1, selectedIndex: 0, correct: true, timeTaken: 5, pointsEarned: 100 },
      { questionId: 2, selectedIndex: 1, correct: false, timeTaken: 3, pointsEarned: 0 },
    ]
    expect(calcAccuracy(answers)).toBe(50)
  })
})

describe('calcTotalTime', () => {
  it('returns elapsed seconds from startTime to now', () => {
    const start = Date.now() - 5000
    const result = calcTotalTime(start)
    expect(result).toBeGreaterThanOrEqual(5)
    expect(result).toBeLessThan(6)
  })
})
