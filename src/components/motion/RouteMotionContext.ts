import { createContext, type RefObject } from 'react';

export type RouteMotionKind = 'primary' | 'forward' | 'back' | 'receipt';
export const RouteMotionContext = createContext<{
  managed: boolean;
  frameRef?: RefObject<HTMLDivElement | null>;
  kind: RouteMotionKind;
  prepare: (kind: RouteMotionKind) => void;
  showNavigation: (show: boolean) => void;
} | null>(null);
