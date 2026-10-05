import { m } from 'framer-motion';
import { useMotionSettings } from './useMotionSettings';

export function SharedTabIndicator({ group }: { group: string }) {
  const { config, reduced } = useMotionSettings();
  return <m.span aria-hidden="true" className="motion-tab-indicator" layoutId={`tab-${group}`} transition={{ duration: reduced ? 0 : config.component, ease: config.ease }} />;
}
