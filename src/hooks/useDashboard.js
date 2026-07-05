import { useState, useEffect, useRef } from 'react';

/**
 * Returns a live clock value updated every second.
 */
export function useClock() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return now;
}

/**
 * Animates a numeric counter from 0 to `target`.
 */
export function useCountUp(target, duration = 1500) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) {
        setValue(target);
        clearInterval(timer);
      } else {
        setValue(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);

  return value;
}

/**
 * Cycles through machine states on an interval (for demo purposes).
 */
export function useMachineStateCycle(states, intervalMs = 8000) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % states.length);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [states, intervalMs]);

  return states[index];
}

/**
 * Simulates real-time data updates by periodically nudging a value.
 */
export function useRealtimeValue(baseValue, range = 5, intervalMs = 2000) {
  const [value, setValue] = useState(baseValue);

  useEffect(() => {
    const timer = setInterval(() => {
      const delta = (Math.random() - 0.5) * range * 2;
      setValue(+(baseValue + delta).toFixed(1));
    }, intervalMs);
    return () => clearInterval(timer);
  }, [baseValue, range, intervalMs]);

  return value;
}

/**
 * Returns whether an element is currently visible in the viewport.
 */
export function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, inView];
}
