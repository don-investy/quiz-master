import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTimer } from '../hooks/useTimer'

describe('useTimer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('initializes with the given duration', () => {
    const onExpire = vi.fn()
    const { result } = renderHook(() => useTimer(15, true, onExpire))
    expect(result.current.timeLeft).toBe(15)
  })

  it('counts down each second when active', () => {
    const onExpire = vi.fn()
    const { result } = renderHook(() => useTimer(15, true, onExpire))
    act(() => { vi.advanceTimersByTime(3000) })
    expect(result.current.timeLeft).toBe(12)
  })

  it('calls onExpire when reaching 0', () => {
    const onExpire = vi.fn()
    renderHook(() => useTimer(3, true, onExpire))
    act(() => { vi.advanceTimersByTime(3000) })
    expect(onExpire).toHaveBeenCalledTimes(1)
  })

  it('does not count down when active is false', () => {
    const onExpire = vi.fn()
    const { result } = renderHook(() => useTimer(15, false, onExpire))
    act(() => { vi.advanceTimersByTime(5000) })
    expect(result.current.timeLeft).toBe(15)
    expect(onExpire).not.toHaveBeenCalled()
  })

  it('resets when active toggles false then true (new question)', () => {
    const onExpire = vi.fn()
    const { result, rerender } = renderHook(
      ({ active }: { active: boolean }) => useTimer(15, active, onExpire),
      { initialProps: { active: true } }
    )
    act(() => { vi.advanceTimersByTime(5000) })
    expect(result.current.timeLeft).toBe(10)
    rerender({ active: false })
    rerender({ active: true })
    expect(result.current.timeLeft).toBe(15)
  })

  it('does not call onExpire more than once', () => {
    const onExpire = vi.fn()
    renderHook(() => useTimer(3, true, onExpire))
    act(() => { vi.advanceTimersByTime(10000) })
    expect(onExpire).toHaveBeenCalledTimes(1)
  })
})
