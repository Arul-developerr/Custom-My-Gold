import { useLayoutEffect, useRef } from 'react';
import { animate, m } from 'framer-motion';
import { useMotionSettings } from './useMotionSettings';

/** One initial portfolio count. Accessible text always contains the settled total. */
export function AnimatedNumber({ value, format, enabled = true }: { value: number; format: (value: number) => string; enabled?: boolean }) {
  const { config, reduced } = useMotionSettings();
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  const controls = useRef<ReturnType<typeof animate> | null>(null);
  const final = format(value);
  const formatter = useRef(format);
  useLayoutEffect(() => { formatter.current = format; }, [format]);
  useLayoutEffect(() => {
    const element = ref.current;
    controls.current?.stop();
    if (element) element.textContent = final;
    return () => { controls.current?.stop(); if (element) element.textContent = final; };
  }, [value, final, enabled, reduced]);
  const start = () => {
    if (started.current || reduced || !enabled || value <= 0) return;
    started.current = true;
    controls.current = animate(0, value, {
      duration: config.major, ease: config.ease,
      onUpdate: current => { if (ref.current) ref.current.textContent = formatter.current(current); },
      onComplete: () => { if (ref.current) ref.current.textContent = final; },
    });
  };
  return <><span className="sr-only">{final}</span><m.span ref={ref} aria-hidden="true" onViewportEnter={start} viewport={{ once: true }}>{final}</m.span></>;
}
