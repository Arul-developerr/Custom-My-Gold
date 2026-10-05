import { useSyncExternalStore } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { m } from 'framer-motion';
import { MobileHeader } from '../home/MobileHeader';
import { useMotionNavigate } from '../../hooks/useMotionNavigate';
import { useMotionSettings } from '../motion/useMotionSettings';

const desktopQuery = '(min-width: 1024px)';
function subscribe(listener: () => void) {
  const query = window.matchMedia(desktopQuery);
  query.addEventListener('change', listener);
  return () => query.removeEventListener('change', listener);
}
const getSnapshot = () => window.matchMedia(desktopQuery).matches;
const links = [
  { label: 'Home', to: '/home' },
  { label: 'Invest', to: '/invest' },
  { label: 'Craft', to: '/personalized-coin' },
  { label: 'Gift', to: '/gift' },
];

/** Desktop presentation; header search, notifications, and profile reuse their existing actions. */
export function DesktopNavigation() {
  const desktop = useSyncExternalStore(subscribe, getSnapshot, () => false);
  const location = useLocation();
  const navigate = useMotionNavigate();
  const { config, reduced } = useMotionSettings();
  const gift = (location.state as { bottomTab?: string } | null)?.bottomTab === 'gift';
  if (!desktop) return null;
  return <div className="desktop-navigation">
    <div className="desktop-navigation-inner">
      <MobileHeader searchId="desktop-search" />
      <nav className="desktop-navigation-links" aria-label="Desktop main navigation">
        {links.map(link => {
          const active = link.label === 'Gift' ? gift : link.label === 'Craft'
            ? !gift && (location.pathname.startsWith('/personalized-coin') || location.pathname.startsWith('/craft'))
            : location.pathname === link.to || (link.label === 'Invest' && (location.pathname.startsWith('/invest/') || location.pathname.startsWith('/buy') || ['/save', '/sell', '/prices'].includes(location.pathname)));
          return <Link key={link.label} to={link.to} aria-current={active ? 'page' : undefined}
            onClick={event => {
              if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
              event.preventDefault();
              navigate(link.to, undefined, 'primary');
            }}>
            {link.label}
            {active && <m.span className="desktop-navigation-indicator" layoutId="desktop-active-tab"
              transition={{ duration: reduced ? 0 : config.micro, ease: config.ease }} aria-hidden="true" />}
          </Link>;
        })}
      </nav>
    </div>
  </div>;
}
