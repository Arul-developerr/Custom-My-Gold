import { startTransition, useCallback, useContext } from 'react';
import { useNavigate, type NavigateOptions, type To } from 'react-router-dom';
import { RouteMotionContext, type RouteMotionKind } from '../components/motion/RouteMotionContext';
import { preloadRoute } from '../utils/preloadRoute';

let navigationRequest = 0;

/** Keep the current screen visible while a lazy destination prepares. */
export function useMotionNavigate() {
  const navigate = useNavigate();
  const motion = useContext(RouteMotionContext);
  return useCallback((to: To | number, options?: NavigateOptions, kind: RouteMotionKind = typeof to === 'number' ? 'back' : 'forward') => {
    const request = ++navigationRequest;
    const changeRoute = () => { if (typeof to === 'number') void navigate(to); else void navigate(to, options); };
    let committed = false;
    const commit = () => { if (committed || request !== navigationRequest) return; committed = true; startTransition(() => {
      motion?.prepare(kind);
      changeRoute();
    }); };
    const preparation = typeof to === 'number' ? null : preloadRoute(typeof to === 'string' ? to : to.pathname ?? '');
    if (!preparation) { commit(); return; }
    // Keep the current screen for at most 180ms. Ready imports navigate immediately;
    // slow imports then show the destination skeleton, without waiting for a fake delay.
    const threshold = window.setTimeout(commit, 180);
    void preparation.then(() => { window.clearTimeout(threshold); commit(); }, () => { window.clearTimeout(threshold); commit(); });
  }, [navigate, motion]);
}
