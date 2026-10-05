import { AnimatePresence, m } from 'framer-motion';
import { useMotionSettings } from './useMotionSettings';

export function AnimatedCount({ value }: { value: number }) {
  const { config, reduced } = useMotionSettings();
  return <span className="motion-count"><span className="sr-only">{value}</span><AnimatePresence initial={false}>
    <m.span key={value} aria-hidden="true" initial={reduced ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -4, position: 'absolute' }} transition={{ duration: reduced ? 0 : config.micro, ease: config.ease }}>{value}</m.span>
  </AnimatePresence></span>;
}
