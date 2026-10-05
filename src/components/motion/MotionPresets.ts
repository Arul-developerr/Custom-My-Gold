import type { Variants } from 'framer-motion';
import type { MotionSettings } from './motionConfig';
import type { RouteMotionKind } from './RouteMotionContext';

export function pageVariants(config: MotionSettings, reduced: boolean, kind: RouteMotionKind = 'forward'): Variants {
  const horizontal = kind === 'primary' || kind === 'back';
  const distance = kind === 'primary' ? config.navPageDistance : config.pageDistance;
  const sign = kind === 'back' ? -1 : 1;
  return {
    initial: { opacity: reduced ? 1 : 0, x: reduced || !horizontal ? 0 : sign * distance, y: reduced || horizontal ? 0 : distance },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration: reduced ? 0 : config.page, ease: config.ease } },
    exit: { opacity: reduced ? 1 : 0, x: reduced || !horizontal ? 0 : -sign * distance, y: reduced || horizontal ? 0 : -4, transition: { duration: reduced ? 0 : config.pageExit, ease: config.exitEase } },
  };
}
export function revealVariants(config: MotionSettings, reduced: boolean): Variants {
  return {
    initial: { opacity: reduced ? 1 : 0, y: reduced ? 0 : Math.min(config.revealDistance, 12) },
    visible: { opacity: 1, y: 0, transition: { duration: reduced ? 0 : config.component, ease: config.ease, staggerChildren: reduced ? 0 : config.stagger } },
  };
}
