import { useMotionNavigate } from "../../hooks/useMotionNavigate";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";


interface GoldActionCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  to: string;
  compact?: boolean;
}

export function GoldActionCard({ icon, title, description, to, compact = false }: GoldActionCardProps) {
  const navigate = useMotionNavigate();
  return (
    <button
      data-motion-card
      onClick={() => navigate(to)}
      className="w-full rounded-2xl border border-line-200 bg-white p-4 text-left transition hover:border-gold-400"
    >
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-gold-300/30 text-gold-600">
        {icon}
      </div>
      <div className="flex items-center justify-between gap-2">
        <span className={`font-semibold text-ink-900 ${compact ? "text-[14px]" : "text-[16px]"}`}>{title}</span>
        <ChevronRight size={16} className="shrink-0 text-muted-400" />
      </div>
      <p className="mt-1 text-[13px] leading-snug text-muted-500">{description}</p>
    </button>
  );
}

export function IconAction({
  icon,
  label,
  sublabel,
  to,
}: {
  icon: ReactNode;
  label: string;
  sublabel: string;
  to: string;
}) {
  const navigate = useMotionNavigate();
  return (
    <button onClick={() => navigate(to)} className="flex flex-1 flex-col items-center gap-2 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cream-200 text-forest-800">
        {icon}
      </div>
      <div>
        <div className="text-[13px] font-semibold text-ink-900">{label}</div>
        <div className="text-[11px] text-muted-500">{sublabel}</div>
      </div>
    </button>
  );
}
