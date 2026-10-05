import { useState, type ReactNode } from 'react';
import { LazyMotion, MotionConfig, LayoutGroup } from 'framer-motion';
import { readMotionConfig } from './motionConfig';
import { MotionContext, useMotionSettings } from './useMotionSettings';

const loadFeatures = () => import('./motionFeatures').then(module => module.default);

export function MotionProvider({ children }: { children: ReactNode }) {
  const [config] = useState(readMotionConfig);
  const { reduced } = useMotionSettings();
  return <MotionContext.Provider value={config}><LazyMotion features={loadFeatures}>
    <MotionConfig reducedMotion={reduced ? 'always' : 'never'} transition={{ duration: reduced ? 0 : config.component, ease: config.ease }}>
      <LayoutGroup id="custom-my-gold">{children}</LayoutGroup>
    </MotionConfig>
  </LazyMotion></MotionContext.Provider>;
}
