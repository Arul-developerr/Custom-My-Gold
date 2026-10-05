import { createContext, useContext, useSyncExternalStore } from 'react';
import { readMotionConfig, type MotionSettings } from './motionConfig';

export const MotionContext = createContext<MotionSettings | null>(null);
const listeners = new Set<() => void>();
let preference: MediaQueryList | undefined;
const media = () => preference ??= window.matchMedia('(prefers-reduced-motion: reduce)');
const changed = () => listeners.forEach(listener => listener());
export function subscribeReducedMotion(listener: () => void) {
  listeners.add(listener);
  if (listeners.size === 1) media().addEventListener('change', changed);
  return () => {
    listeners.delete(listener);
    if (!listeners.size) preference?.removeEventListener('change', changed);
  };
}
export function motionPreference() {
  return typeof window !== 'undefined' && media().matches;
}
/** A shared, live subscription also responds to preference changes during an animation. */
export function useMotionSettings() {
  const config = useContext(MotionContext) ?? readMotionConfig();
  const reduced = useSyncExternalStore(subscribeReducedMotion, motionPreference, () => false);
  return { config, reduced };
}
