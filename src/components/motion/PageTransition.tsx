import { useCallback, useContext, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { AnimatePresence, m, usePresenceData } from 'framer-motion';
import { BottomNavigation } from '../navigation/BottomNavigation';
import { DesktopNavigation } from '../navigation/DesktopNavigation';
import { RouteMotionContext, type RouteMotionKind } from './RouteMotionContext';
import { useMotionSettings } from './useMotionSettings';
import { pageVariants } from './MotionPresets';
import { usePresenceAccessibility } from './usePresenceAccessibility';

type PresenceData = { kind: RouteMotionKind; scroll: number };

function RouteFrame({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const present = usePresenceAccessibility(ref);
  const route = useContext(RouteMotionContext);
  const scopedRoute = useMemo(() => route ? { ...route, frameRef: ref } : null, [route]);
  const data = usePresenceData() as PresenceData | undefined;
  const { config, reduced } = useMotionSettings();
  const back = data?.kind === 'back';
  const variants = {
    initial: { opacity: reduced ? 1 : 0, x: reduced ? 0 : back ? '-8%' : '8%' },
    visible: { opacity: 1, x: 0, transition: { duration: reduced ? 0 : .38, ease: config.ease } },
    exit: { opacity: 0, x: reduced ? 0 : back ? '4%' : '-4%', transition: { duration: reduced ? 0 : .32, ease: config.ease } },
  };
  return <m.div ref={ref} className="motion-route-frame" data-route-exiting={!present || undefined}
    inert={!present} aria-hidden={!present || undefined}
    style={present ? { position: 'relative' } : { position: 'absolute', top: -(data?.scroll ?? 0), left: 0, right: 0 }}
    variants={variants} initial="initial" animate="visible" exit="exit"><RouteMotionContext.Provider value={scopedRoute}>{children}</RouteMotionContext.Provider></m.div>;
}

/** Keep route presence and navigation mounted above the existing page layouts. */
export function RouteTransition({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigationType = useNavigationType();
  const [requestedKind, setKind] = useState<RouteMotionKind>('forward');
  const [showNav, setShowNav] = useState(false);
  const [outgoingScroll, setOutgoingScroll] = useState(0);
  const prepare = useCallback((kind: RouteMotionKind) => { setOutgoingScroll(window.scrollY); setKind(kind); }, []);
  const kind = navigationType === 'POP' ? 'back' : location.pathname === '/order/success' ? 'receipt' : requestedKind;
  const context = useMemo(() => ({ managed: true, kind, prepare, showNavigation: setShowNav }), [kind, prepare]);
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname, navigationType]);
  const publicRoute = ['/', '/onboarding', '/onboarding/profile', '/welcome', '/signin', '/signup', '/otp'].includes(location.pathname);
  return <RouteMotionContext.Provider value={context}>
    {!publicRoute && <DesktopNavigation />}
    <div className="motion-route-stack"><AnimatePresence initial={false} mode="sync" custom={{ kind, scroll: outgoingScroll }}>
      <RouteFrame key={location.pathname}>{children}</RouteFrame>
    </AnimatePresence></div>
    {!publicRoute && showNav && <div className="app-shell motion-navigation-host"><BottomNavigation /></div>}
  </RouteMotionContext.Provider>;
}

/** Transform main only: the existing header and fixed navigation stay outside. */
export function PageTransition({ children, className }: { children: ReactNode; className: string }) {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  const route = useContext(RouteMotionContext);
  const presence = usePresenceData() as PresenceData | undefined;
  const { config, reduced } = useMotionSettings();
  const kind = presence?.kind ?? route?.kind ?? 'forward';
  const ref = useRef<HTMLElement>(null);
  const present = usePresenceAccessibility(ref);
  useLayoutEffect(() => {
    if (!route?.managed && present && navigationType !== 'POP') window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, navigationType, present, route?.managed]);
  if (route?.managed) return <main data-motion-page className={`motion-route ${className}`}>{children}</main>;
  return <m.main ref={ref} data-motion-page className={`motion-route ${className}`} inert={!present} aria-hidden={!present || undefined}
    variants={pageVariants(config, reduced, kind)} initial={route?.managed ? undefined : reduced ? false : 'initial'}
    animate={route?.managed ? undefined : 'visible'} exit={route?.managed ? undefined : 'exit'}>{children}</m.main>;
}
