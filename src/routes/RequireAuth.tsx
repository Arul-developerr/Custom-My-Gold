import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useApp } from "../context/AppContext";
import { resolvePostAuthDestination } from '../utils/authDestination';
import { useIsPresent } from 'framer-motion';

export function RequireAuth({ children, allowIncomplete = false }: { children: ReactNode; allowIncomplete?: boolean }) {
  const destination = resolvePostAuthDestination(useApp());
  const present = useIsPresent();
  // Outgoing animated routes must not redirect the newly opened page.
  if (!present) return null;
  if (destination !== '/home' && !(allowIncomplete && destination === '/onboarding/profile')) {
    return <Navigate to={destination} replace />;
  }
  return <>{children}</>;
}
