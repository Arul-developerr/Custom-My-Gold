import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import { loadState, saveState } from '../../utils/storage';
import { GoldAwakening, type GoldAwakeningMode } from '../intro/GoldAwakening';
import { useMotionSettings } from '../motion/useMotionSettings';

/** Keep startup orchestration in the existing splash entry point. */
export function SplashScreen({ onFinish }: { onFinish: () => void }) {
  const { isAuthenticated } = useApp();
  const { reduced } = useMotionSettings();
  const [mode] = useState<GoldAwakeningMode>(() =>
    isAuthenticated || loadState<boolean>('introSeen', false) === true ? 'short' : 'full',
  );
  const [visible, setVisible] = useState(true);
  const [skipped, setSkipped] = useState(false);

  const dismiss = useCallback(() => {
    saveState('introSeen', true);
    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return;
    // Exit adds 600 / 300 / 120ms: totals are 6s / 0.9s / 0.3s.
    const timer = window.setTimeout(dismiss, reduced ? 180 : mode === 'full' ? 5400 : 600);
    return () => window.clearTimeout(timer);
  }, [dismiss, mode, reduced, visible]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, []);

  return (
    <AnimatePresence custom={skipped || reduced} onExitComplete={onFinish}>
      {visible && (
        <GoldAwakening
          key="gold-awakening"
          mode={reduced ? 'reduced' : mode}
          onSkip={() => { setSkipped(true); dismiss(); }}
        />
      )}
    </AnimatePresence>
  );
}
