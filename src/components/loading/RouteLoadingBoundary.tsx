import { Component, Suspense, useCallback, useContext, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { AnimatePresence, animate, m } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { RouteSkeleton } from '../skeleton/pages/RouteSkeleton';
import { LoadingRegion } from './LoadingRegion';
import { useMotionSettings } from '../motion/useMotionSettings';
import { RouteMotionContext } from '../motion/RouteMotionContext';
import { PageLayout } from '../layout/PageLayout';

class RouteError extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() {
    // A fresh document retries failed module requests, including a stale deploy chunk.
    return this.state.failed ? <PageLayout><LoadingRegion status="error" skeleton={null} error="Unable to open this page. Check your connection and try again." onRetry={() => window.location.reload()} /></PageLayout> : this.props.children;
  }
}

function Pending({ onPending }: { onPending: () => void }) {
  useLayoutEffect(onPending, [onPending]);
  return <RouteSkeleton />;
}
function Ready({ children, getStarted, onReady }: { children: ReactNode; getStarted: () => number; onReady: (shown: boolean) => void }) {
  const { reduced } = useMotionSettings();
  const frameRef = useContext(RouteMotionContext)?.frameRef;
  useLayoutEffect(() => {
    const start = getStarted();
    const shown = start > 0 && performance.now() - start >= 180;
    onReady(shown);
    const pageRoot = frameRef?.current?.firstElementChild;
    if (!shown || !pageRoot) return;
    // Animate the existing page root, preserving every direct-child responsive selector.
    const animation = animate(pageRoot as HTMLElement, { opacity: [0, 1], y: reduced ? [0, 0] : [8, 0] }, { duration: reduced ? .15 : .28, ease: [.22, 1, .36, 1] });
    return () => animation.stop();
  }, [getStarted, onReady, reduced, frameRef]);
  return <>{children}</>;
}
function BoundaryContent({ children }: { children: ReactNode }) {
  const started = useRef(0);
  const [leaving, setLeaving] = useState(false);
  const { reduced } = useMotionSettings();
  const onReady = useCallback((shown: boolean) => setLeaving(shown), []);
  const onPending = useCallback(() => { started.current = performance.now(); }, []);
  const getStarted = useCallback(() => started.current, []);
  return <>
    <Suspense fallback={<Pending onPending={onPending} />}><Ready getStarted={getStarted} onReady={onReady}>{children}</Ready></Suspense>
    <AnimatePresence>{leaving && <m.div className="route-loading-overlay" aria-hidden="true" inert initial={{ opacity: 1 }} animate={{ opacity: 0 }} transition={{ duration: reduced ? .15 : .28, ease: [.22, 1, .36, 1] }} onAnimationComplete={() => setLeaving(false)}><RouteSkeleton /></m.div>}</AnimatePresence>
  </>;
}
/** Boundary is inside RouteTransition, so navigation never suspends with the page. */
export function RouteLoadingBoundary({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  return <RouteError key={pathname}><BoundaryContent>{children}</BoundaryContent></RouteError>;
}
