import { useRef, type ReactNode } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { useMotionSettings } from './useMotionSettings';
import { usePresenceAccessibility } from './usePresenceAccessibility';

function SwapPanel({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const present = usePresenceAccessibility(ref);
  const { config, reduced } = useMotionSettings();
  return <m.div ref={ref} data-motion-managed className="motion-swap-panel" inert={!present} aria-hidden={!present || undefined}
    style={present ? undefined : { position: 'absolute', inset: 0, pointerEvents: 'none' }}
    initial={reduced ? false : { opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: reduced ? 0 : -8 }}
    transition={{ duration: reduced ? 0 : config.component, ease: config.ease }}>{children}</m.div>;
}
/** Enter immediately; outgoing panels cannot accept focus, input or pointer events. */
export function Swap({ children, stateKey, className = '' }: { children: ReactNode; stateKey: string; className?: string }) {
  return <div className={`motion-swap ${className}`} data-motion-managed><AnimatePresence initial={false} mode="sync"><SwapPanel key={stateKey}>{children}</SwapPanel></AnimatePresence></div>;
}
