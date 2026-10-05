import { motionTokens } from '../../utils/motion';

/** Adapt the existing CSS tokens to Framer's seconds. CSS remains the source of truth. */
export function readMotionConfig() {
  const tokens = motionTokens();
  const parsed = tokens.easing.match(/[\d.]+/g)?.map(Number);
  return {
    micro: tokens.fast / 1000, component: tokens.normal / 1000,
    page: tokens.premium / 1000, major: tokens.cinematic / 1000,
    chart: tokens.chart / 1000, stagger: tokens.stagger / 1000,
    pageDistance: tokens.page, revealDistance: tokens.reveal,
    navPageDistance: tokens.navPage, pageExit: tokens.exit / 1000,
    exitEase: [0.4, 0, 1, 1] as [number, number, number, number],
    navSpring: { type: 'spring' as const, stiffness: tokens.navStiffness, damping: tokens.navDamping, mass: tokens.navMass },
    ease: (parsed?.length === 4 ? parsed : [0.22, 1, 0.36, 1]) as [number, number, number, number],
  };
}
export type MotionSettings = ReturnType<typeof readMotionConfig>;
