import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

export function RequireAuth({ children }: { children: ReactNode }) {
  const { isAuthenticated, isVerified } = useApp();

  // Not authenticated at all → back to welcome
  if (!isAuthenticated) {
    return <Navigate to="/welcome" replace />;
  }

  // Authenticated but OTP not yet verified → force OTP screen
  if (!isVerified) {
    return <Navigate to="/otp" replace />;
  }

  return <>{children}</>;
}
