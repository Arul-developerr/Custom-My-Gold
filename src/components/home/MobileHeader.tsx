import { useMotionNavigate } from "../../hooks/useMotionNavigate";
import { useMemo, useState } from "react";

import { ArrowUpRight, Bell, Search, User, X } from "lucide-react";
import { BrandMark } from "../ui/Logo";
import { useApp } from "../../context/AppContext";
import { MotionPresence } from "../ui/MotionPresence";

const SEARCH_DESTINATIONS = [
  { label: "Invest in gold", to: "/buy" },
  { label: "Save in gold", to: "/save" },
  { label: "Sell gold", to: "/sell" },
  { label: "Personalized coins", to: "/personalized-coin" },
  { label: "Orders", to: "/orders" },
  { label: "Help & support", to: "/help" },
];

export function MobileHeader({ searchId = 'home-search' }: { searchId?: string }) {
  const navigate = useMotionNavigate();
  const { user, notifications, clearNotifications } = useApp();
  const [panel, setPanel] = useState<"search" | "notifications" | null>(null);
  const [query, setQuery] = useState("");

  const searchResults = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return SEARCH_DESTINATIONS.slice(0, 4);
    return SEARCH_DESTINATIONS.filter((item) => item.label.toLowerCase().includes(normalizedQuery));
  }, [query]);

  function openSearch() {
    setPanel((current) => current === "search" ? null : "search");
    setQuery("");
  }

  function openNotifications() {
    setPanel((current) => current === "notifications" ? null : "notifications");
  }

  return (
    <header className="relative z-40 bg-forest-900 px-4 pb-4 pt-[max(env(safe-area-inset-top),14px)] text-cream-100 sm:px-5">
      <div className="flex min-h-12 items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => navigate("/home")}
          className="flex min-w-0 items-center gap-2.5 text-left"
          aria-label="CUSTOM MY GOLD home"
        >
          <BrandMark size={54} />
          <span className="min-w-0">
            <span className="block whitespace-nowrap font-display text-[15px] font-semibold tracking-[0.045em] text-brand-white sm:text-[17px]">
              CUSTOM MY GOLD
            </span>
            <span className="mt-0.5 block whitespace-nowrap text-[7px] font-medium tracking-[0.2em] text-brand-light-gold sm:text-[8px]">
              TURNING GOLD INTO YOUR FUTURE
            </span>
          </span>
        </button>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={openSearch}
            className="header-glass-control flex h-9 w-9 items-center justify-center rounded-full border border-brand-light-gold/45 text-brand-light-gold transition hover:bg-white/10"
            aria-label="Search"
            aria-expanded={panel === "search"}
          >
            {panel === "search" ? <X size={18} /> : <Search size={18} />}
          </button>
          <button
            type="button"
            onClick={openNotifications}
            className="header-glass-control relative flex h-9 w-9 items-center justify-center rounded-full border border-brand-light-gold/45 text-brand-light-gold transition hover:bg-white/10"
            aria-label="Notifications"
            aria-expanded={panel === "notifications"}
          >
            <Bell size={18} />
            {notifications > 0 && <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500 ring-2 ring-forest-900" />}
          </button>
          <button
            type="button"
            onClick={() => navigate("/profile")}
            className="header-glass-control flex h-10 w-10 items-center justify-center rounded-full border border-brand-light-gold bg-cream-100 text-sm font-semibold text-forest-900 transition hover:bg-brand-white"
            aria-label="My profile"
          >
            {user.avatarInitial || <User size={17} />}
          </button>
        </div>
      </div>

      <MotionPresence present={panel === "search"}>
        <div className="absolute left-3 right-3 top-[calc(100%-4px)] rounded-2xl border border-line-200 bg-brand-white p-3 text-ink-900 shadow-xl sm:left-5 sm:right-5">
          <label className="sr-only" htmlFor={searchId}>Search CUSTOM MY GOLD</label>
          <div className="flex items-center gap-2 rounded-xl border border-line-200 bg-brand-cream px-3">
            <Search size={16} className="shrink-0 text-muted-500" />
            <input
              id={searchId}
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search gold, savings, coins..."
              className="h-11 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-500"
            />
          </div>
          <div className="mt-2">
            {searchResults.length ? searchResults.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  setPanel(null);
                  navigate(item.to);
                }}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm text-ink-900 transition hover:bg-brand-cream"
              >
                {item.label}<ArrowUpRight size={15} className="text-muted-500" />
              </button>
            )) : <p className="px-3 py-3 text-sm text-muted-500">No matching destinations.</p>}
          </div>
        </div>
      </MotionPresence>

      <MotionPresence present={panel === "notifications"}>
        <div className="absolute right-3 top-[calc(100%-4px)] w-[min(320px,calc(100vw-24px))] rounded-2xl border border-line-200 bg-brand-white p-4 text-ink-900 shadow-xl sm:right-5">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-semibold">Notifications</h2>
              <p className="mt-1 text-sm text-muted-500">
                {notifications > 0 ? "You have one new account update." : "You’re all caught up."}
              </p>
            </div>
            <button type="button" onClick={() => setPanel(null)} aria-label="Close notifications" className="rounded-full p-1 text-muted-500 hover:bg-brand-cream">
              <X size={17} />
            </button>
          </div>
          {notifications > 0 && (
            <button
              type="button"
              onClick={() => {
                clearNotifications();
                setPanel(null);
              }}
              className="mt-4 w-full rounded-full border border-brand-champagne px-4 py-2.5 text-sm font-semibold text-forest-900 transition hover:bg-brand-cream"
            >
              Mark as read
            </button>
          )}
        </div>
      </MotionPresence>
    </header>
  );
}
