import { useState, useEffect, useRef } from 'react';

interface UseTimerResult {
  timeLeft: number;
}

/**
 * Countdown timer hook.
 * @param duration  Starting seconds. Timer resets when `active` toggles true or `duration` changes.
 * @param active    If false, timer is paused. Toggle false→true to reset for a new question.
 * @param onExpire  Called exactly once when timeLeft reaches 0.
 */
export function useTimer(
  duration: number,
  active: boolean,
  onExpire: () => void
): UseTimerResult {
  const [timeLeft, setTimeLeft] = useState(duration);
  const onExpireRef = useRef(onExpire);
  const firedRef = useRef(false);

  // Keep callback ref current without restarting the interval
  useEffect(() => {
    onExpireRef.current = onExpire;
  }, [onExpire]);

  // Countdown interval — resets whenever active or duration changes
  useEffect(() => {
    if (!active) return;

    setTimeLeft(duration);
    firedRef.current = false;

    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (!firedRef.current) {
            firedRef.current = true;
            onExpireRef.current();
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [active, duration]);

  return { timeLeft };
}
