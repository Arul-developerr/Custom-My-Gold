import type { ReactNode } from 'react';
import { AnimatePresence, m, useIsPresent } from 'framer-motion';
import { useMotionSettings } from './useMotionSettings';

function Panel({ children }: { children: ReactNode }) {
  const present = useIsPresent();
  const { config, reduced } = useMotionSettings();
  return <m.div data-motion-managed inert={!present} aria-hidden={!present || undefined} style={{ overflow: 'hidden' }}
    initial={reduced ? false : { height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
    transition={{ duration: reduced ? 0 : config.component, ease: config.ease }}>{children}</m.div>;
}
export function Collapse({ children, open, id }: { children: ReactNode; open: boolean; id: string }) {
  return <div id={id} data-motion-managed><AnimatePresence initial={false}>{open && <Panel key={id}>{children}</Panel>}</AnimatePresence></div>;
}
