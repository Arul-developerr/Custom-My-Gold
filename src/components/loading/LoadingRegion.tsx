import { useState, type ReactNode } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { useMotionSettings } from '../motion/useMotionSettings';

export type LoadingStatus = 'idle' | 'loading' | 'success' | 'error' | 'empty';
/** Use actual request state; synchronous/local data should remain success/empty. */
export function LoadingRegion({ status, skeleton, children, empty, error = 'Unable to load this content.', onRetry, label = 'Loading content', className = '' }: {
  status: LoadingStatus; skeleton: ReactNode; children?: ReactNode; empty?: ReactNode; error?: string; onRetry?: () => void; label?: string; className?: string;
}) {
  const { reduced } = useMotionSettings();
  const [previousStatus, setPreviousStatus] = useState(status);
  const [wasLoading, setWasLoading] = useState(false);
  if (previousStatus !== status) {
    setPreviousStatus(status);
    if (previousStatus === 'loading') setWasLoading(true);
  }
  const content = status === 'loading' ? skeleton : status === 'error' ? <div className="loading-error" role="alert"><h2>Something didn’t load.</h2><p>{error}</p>{onRetry && <button type="button" onClick={onRetry}>Retry</button>}</div> : status === 'empty' ? empty : children;
  return <div className={`loading-region ${className}`} aria-busy={status === 'loading' || undefined}>
    {status === 'loading' && <span className="sr-only" role="status">{label}</span>}
    <AnimatePresence initial={false} mode="sync"><m.div key={status === 'loading' ? 'loading' : status} className="loading-region-layer"
      initial={wasLoading && status !== 'loading' ? { opacity: 0, y: reduced ? 0 : 8 } : false}
      animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? .15 : .28, ease: [.22, 1, .36, 1] }}>
      {content}
    </m.div></AnimatePresence>
  </div>;
}
