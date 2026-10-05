import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { animateMotion, reducedMotion } from '../../utils/motion';

/** Retains a closing panel briefly for its exit; inert prevents interaction while closing. */
export function MotionPresence({ present, children }: { present: boolean; children: ReactNode }) {
  const [mounted, setMounted] = useState(present);
  const [previous, setPrevious] = useState(present);
  if (present !== previous) { setPrevious(present); if (present) setMounted(true); }
  const wrapper = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const element = wrapper.current?.firstElementChild;
    if (!element) return;
    let alive = true;
    const settle = () => { if (alive && !present) setMounted(false); };
    if (!present && reducedMotion()) { void Promise.resolve().then(settle); return () => { alive = false; }; }
    const frames = [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }];
    const animation = animateMotion(element, present ? frames : [...frames].reverse());
    if (!present) { if (animation) void animation.finished.then(settle, () => {}); else void Promise.resolve().then(settle); }
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const finish = () => { if (preference.matches) { animation?.cancel(); settle(); } };
    preference.addEventListener('change', finish);
    return () => { alive = false; preference.removeEventListener('change', finish); animation?.cancel(); };
  }, [present, mounted]);
  return mounted ? <div ref={wrapper} style={{ display: 'contents' }} inert={!present}>{children}</div> : null;
}
