import { useContext, useLayoutEffect, type ReactNode } from "react";
import { useIsPresent } from 'framer-motion';
import { RouteMotionContext } from '../motion/RouteMotionContext';
import { AppHeader } from "./AppHeader";
import { BottomNavigation } from "../navigation/BottomNavigation";
import { PageTransition } from "../motion/PageTransition";

interface PageLayoutProps {
  children: ReactNode;
  backTo?: string;
  backLabel?: string;
  rightSlot?: ReactNode;
  showNav?: boolean;
  eyebrow?: ReactNode;
  noHeaderPadding?: boolean;
  /** Replace the default AppHeader with a custom header component */
  customHeader?: ReactNode;
  /** Remove horizontal padding from main content (for edge-to-edge sections) */
  noPadding?: boolean;
}

export function PageLayout({
  children,
  backTo,
  backLabel,
  rightSlot,
  showNav = true,
  eyebrow,
  noHeaderPadding = false,
  customHeader,
  noPadding = false,
}: PageLayoutProps) {
  const routeMotion = useContext(RouteMotionContext);
  const present = useIsPresent();
  useLayoutEffect(() => {
    if (present) routeMotion?.showNavigation(showNav);
  }, [routeMotion, present, showNav]);
  return (
    <div className="app-shell flex flex-col">
      <div className={noHeaderPadding ? "" : "relative"}>
        {customHeader ?? (
          <AppHeader backTo={backTo} backLabel={backLabel} rightSlot={rightSlot} />
        )}
        {eyebrow}
      </div>
      <PageTransition className={`flex-1 ${noPadding ? "" : "px-5"} ${showNav ? "page-content-with-nav" : "pb-8"}`}>{children}</PageTransition>
      {showNav && !routeMotion?.managed && <BottomNavigation />}
    </div>
  );
}
