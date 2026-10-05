import { preloadRoute } from '../../utils/preloadRoute';
import { useMotionNavigate } from "../../hooks/useMotionNavigate";
import { Link, useLocation } from "react-router-dom";
import { Gem, House, TrendingUp, UserRound } from "lucide-react";
import { m } from 'framer-motion';
import { useMotionSettings } from "../motion/useMotionSettings";
import "./bottom-navigation.css";

const ITEMS = [
  { id: "home", label: "Home", to: "/home", icon: House },
  { id: "invest", label: "Invest", to: "/invest", icon: TrendingUp },
  { id: "craft", label: "Craft", to: "/craft", icon: Gem },
  { id: "profile", label: "Profile", to: "/profile", icon: UserRound },
];

/** One shared glass pill; existing route aliases retain all product flows. */
export function BottomNavigation() {
  const navigate = useMotionNavigate();
  const { config, reduced } = useMotionSettings();
  const { pathname } = useLocation();
  const activeId = pathname === "/home" || pathname === "/" ? "home"
    : pathname === "/personalized-coin" || pathname === "/coin" || pathname === "/gift" || pathname.startsWith('/craft') ? "craft"
      : pathname.startsWith("/profile") || pathname === "/notifications" || pathname.startsWith('/help') || pathname === '/policies' || pathname === '/terms' || pathname === '/privacy' ? "profile"
        : pathname.startsWith("/buy") || pathname === "/invest" || pathname.startsWith('/invest/') || pathname === "/save" || pathname === "/sell" || pathname === "/prices" ? "invest"
          : "";

  return (
    <nav className="glass-bottom-navigation" aria-label="Main navigation">
      {ITEMS.map(({ id, label, to, icon: Icon }) => {
        const active = activeId === id;
        return <Link key={id} to={to} onPointerEnter={() => { void preloadRoute(to)?.catch(() => {}); }} onFocus={() => { void preloadRoute(to)?.catch(() => {}); }} onClick={event => {
          // Preserve native link behavior for new tabs and modified clicks.
          if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          navigate(to, pathname === to ? { replace: true } : undefined, 'primary');
        }} className="glass-nav-link" aria-current={active ? "page" : undefined}>
          {active && <m.span layoutId="active-nav" className="glass-nav-capsule" aria-hidden="true" transition={reduced ? { duration: 0 } : config.navSpring} />}
          <m.span className="glass-nav-icon" initial={false} animate={{ scale: active || reduced ? 1 : .96, opacity: active ? 1 : .88 }} transition={{ duration: reduced ? 0 : config.micro, ease: config.ease }}><Icon size={22} strokeWidth={active ? 2 : 1.7} aria-hidden="true" /></m.span>
          <span>{label}</span>
        </Link>;
      })}
    </nav>
  );
}
