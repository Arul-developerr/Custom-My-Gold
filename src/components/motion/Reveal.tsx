import type { ReactNode } from 'react';
import { m } from 'framer-motion';
import { useMotionSettings } from './useMotionSettings';
import { revealVariants } from './MotionPresets';

export function Reveal({ children, className = '', as = 'section' }: { children: ReactNode; className?: string; as?: 'section' | 'div' | 'header' | 'nav' }) {
  const { config, reduced } = useMotionSettings();
  const Element = m[as];
  return <Element data-motion-managed className={className} variants={revealVariants(config, reduced)} initial={reduced ? false : 'initial'} whileInView="visible" viewport={{ once: true, amount: 0.08 }}>{children}</Element>;
}
