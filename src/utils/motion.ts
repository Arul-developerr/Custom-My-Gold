/** CSS custom properties are the single source of truth for motion timing. */
export function motionTokens() {
  const styles = typeof document === 'undefined' ? undefined : getComputedStyle(document.documentElement);
  const number = (name: string, fallback: number) => parseFloat(styles?.getPropertyValue(`--motion-${name}`) ?? '') || fallback;
  return {
    fast: number('fast', 150), normal: number('normal', 240), premium: number('premium', 380),
    cinematic: number('cinematic', 600), chart: number('chart', 600), stagger: number('stagger', 60),
    page: number('page-distance', 10), reveal: number('reveal-distance', 16),
    navPage: number('nav-page-distance', 20), exit: number('page-exit', 260),
    navStiffness: number('nav-stiffness', 380), navDamping: number('nav-damping', 36), navMass: number('nav-mass', .8),
    easing: styles?.getPropertyValue('--motion-easing').trim() || 'cubic-bezier(0.22, 1, 0.36, 1)',
  };
}

export function reducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Always shows final content under reduced motion; never delays navigation or values. */
export function animateMotion(element: Element, frames: Keyframe[], duration = motionTokens().normal, delay = 0) {
  if (reducedMotion()) return undefined;
  return element.animate(frames, { duration, delay, easing: motionTokens().easing, fill: 'backwards' });
}
