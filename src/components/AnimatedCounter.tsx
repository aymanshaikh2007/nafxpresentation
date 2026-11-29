import React, { useEffect, useRef, useState } from 'react';
import { formatIndianNumber } from '../utils/presentationLogic';

interface AnimatedCounterProps {
  target: number;
  formatter?: 'indian' | 'standard';
  prefix?: string;
  suffix?: string;
  durationMs?: number;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  target,
  formatter = 'standard',
  prefix = '',
  suffix = '',
  durationMs = 420,
}) => {
  const [displayValue, setDisplayValue] = useState<number>(target);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      setDisplayValue(target);
      setHasAnimated(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry?.isIntersecting) return;
        setHasAnimated(true);
        observer.disconnect();

        const start = performance.now();
        const animate = (now: number) => {
          const progress = Math.min(1, (now - start) / durationMs);
          const eased = 1 - Math.pow(1 - progress, 3);
          setDisplayValue(Math.round(target * eased));
          if (progress < 1) {
            requestAnimationFrame(animate);
          } else {
            setDisplayValue(target);
          }
        };
        setDisplayValue(0);
        requestAnimationFrame(animate);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, durationMs, hasAnimated]);

  const formatted =
    formatter === 'indian'
      ? formatIndianNumber(displayValue)
      : displayValue.toLocaleString('en-US');

  return (
    <span ref={ref} className="font-mono-tabular tabular-nums">
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};
