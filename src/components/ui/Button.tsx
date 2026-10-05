import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

interface BaseProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  icon?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
}

export function PrimaryButton({
  children,
  icon = true,
  loading = false,
  fullWidth = true,
  className = "",
  disabled,
  ...rest
}: BaseProps) {
  return (
    <button
      className={`${fullWidth ? "w-full" : ""} relative inline-flex items-center justify-center gap-2 rounded-full bg-forest-800 px-6 py-4 text-[15px] font-semibold text-cream-100 transition active:scale-[0.98] hover:bg-forest-700 disabled:opacity-50 disabled:pointer-events-none ${className}`}
      disabled={disabled || loading}
      aria-busy={loading}
      {...rest}
    >
      {children}
      {icon ? loading ? <span className="motion-loading" style={{ width: 18, gap: 3 }} aria-hidden="true"><i /><i /><i /></span> : <ArrowRight size={18} /> : loading && <span className="motion-loading absolute right-2" aria-hidden="true"><i /><i /><i /></span>}
      {loading && <span className="sr-only"> — Processing</span>}
    </button>
  );
}

export function SecondaryButton({
  children,
  icon = false,
  loading = false,
  fullWidth = true,
  className = "",
  disabled,
  ...rest
}: BaseProps) {
  return (
    <button
      className={`${fullWidth ? "w-full" : ""} relative inline-flex items-center justify-center gap-2 rounded-full border border-forest-800 bg-transparent px-6 py-4 text-[15px] font-semibold text-forest-800 transition active:scale-[0.98] hover:bg-forest-800/5 disabled:opacity-50 disabled:pointer-events-none ${className}`}
      disabled={disabled || loading}
      aria-busy={loading}
      {...rest}
    >
      {children}
      {icon ? loading ? <span className="motion-loading" style={{ width: 18, gap: 3 }} aria-hidden="true"><i /><i /><i /></span> : <ArrowRight size={18} /> : loading && <span className="motion-loading absolute right-2" aria-hidden="true"><i /><i /><i /></span>}
      {loading && <span className="sr-only"> — Processing</span>}
    </button>
  );
}

export function GhostLink({ children, className = "", ...rest }: BaseProps) {
  return (
    <button
      className={`text-[15px] font-semibold text-forest-800 underline-offset-2 hover:underline ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}
