import { useMotionNavigate } from "../../hooks/useMotionNavigate";
import { Bell, ChevronLeft } from "lucide-react";

import { BrandMark } from "../ui/Logo";
import { useApp } from "../../context/AppContext";

interface AppHeaderProps {
  backTo?: string;
  backLabel?: string;
  rightSlot?: React.ReactNode;
}

export function AppHeader({ backTo, backLabel, rightSlot }: AppHeaderProps) {
  const navigate = useMotionNavigate();
  const { user, notifications, clearNotifications } = useApp();

  return (
    <header className="flex items-center justify-between px-5 pt-6 pb-4">
      <div className="flex items-center gap-3">
        {backTo !== undefined ? (
          <button
            onClick={() => (backTo ? navigate(backTo) : navigate(-1))}
            className="flex items-center gap-1 text-ink-900"
            aria-label="Go back"
          >
            <ChevronLeft size={22} />
            {backLabel && <span className="text-[15px]">{backLabel}</span>}
          </button>
        ) : (
          <div className="flex items-center gap-2.5">
            <BrandMark size={30} />
            <div className="leading-tight">
              <div className="font-display text-[13px] tracking-[0.1em] text-forest-800">
                MAKE MY GOLD
              </div>
              <div className="text-[7px] uppercase tracking-[0.14em] text-muted-500">
                Growing Value. Enriching Lives.
              </div>
            </div>
          </div>
        )}
      </div>
      <div className="flex items-center gap-3">
        {rightSlot}
        {!rightSlot && (
          <>
            <button
              onClick={clearNotifications}
              className="relative text-ink-900"
              aria-label="Notifications"
            >
              <Bell size={22} />
              {notifications > 0 && (
                <span className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-red-500" />
              )}
            </button>
            <button
              onClick={() => navigate("/profile")}
              className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-800 text-[15px] font-semibold text-cream-100"
              aria-label="My profile"
            >
              {user.avatarInitial}
            </button>
          </>
        )}
      </div>
    </header>
  );
}
