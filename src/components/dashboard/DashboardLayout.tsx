import { LoadingImage } from '../loading/LoadingImage';
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Bell, ArrowLeft, ArrowUpRight } from "lucide-react";
import { m } from "framer-motion";
import { PageLayout } from "../layout/PageLayout";
import { BrandMark } from "../ui/Logo";
import { useMotionNavigate } from "../../hooks/useMotionNavigate";
import { useDashboardData } from "../../hooks/useDashboardData";
import { Reveal } from "../motion/Reveal";
import { useMotionSettings } from "../motion/useMotionSettings";
import { revealVariants } from "../motion/MotionPresets";
import "./dashboard.css";
const MotionLink = m.create(Link);

export function DashboardLink({
  to,
  children,
  className = "",
  label,
  onNavigate,
}: {
  to: string;
  children: ReactNode;
  className?: string;
  label?: string;
  onNavigate?: () => void;
}) {
  const navigate = useMotionNavigate();
  const { config, reduced } = useMotionSettings();
  return (
    <MotionLink
      to={to}
      variants={revealVariants(config, reduced)}
      className={className}
      aria-label={label}
      onClick={(event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        onNavigate?.();
        navigate(to);
      }}
    >
      {children}
    </MotionLink>
  );
}
export function DashboardAvatar({
  size = "small",
}: {
  size?: "small" | "large";
}) {
  const { user } = useDashboardData();
  return (
    <span
      className={`dash-avatar ${size === "large" ? "dash-avatar-large" : ""}`}
    >
      {user.avatarDataUrl ? (
        <LoadingImage src={user.avatarDataUrl} alt="" />
      ) : (
        user.avatarInitial
      )}
    </span>
  );
}
export function DashboardHeader() {
  const { unread } = useDashboardData();
  return (
    <Reveal as="header" className="dash-header">
      <DashboardLink
        to="/home"
        className="dash-brand"
        label="CUSTOM MY GOLD home"
      >
        <BrandMark size={60} />
        <span>
          CUSTOM MY GOLD<small>TURNING GOLD INTO YOUR FUTURE</small>
        </span>
      </DashboardLink>
      <div className="dash-header-actions">
        <DashboardLink
          to="/notifications"
          className="dash-icon-link"
          label={`Notifications${unread ? `, ${unread} unread` : ""}`}
        >
          <Bell size={20} aria-hidden="true" />
          {unread > 0 && <i aria-hidden="true" />}
        </DashboardLink>
        <DashboardLink
          to="/profile/edit"
          className="dash-icon-link"
          label="Edit your profile"
        >
          <DashboardAvatar />
        </DashboardLink>
      </div>
    </Reveal>
  );
}
export function DashboardLayout({
  children,
  title,
  eyebrow = "YOUR PRIVATE GOLD ACCOUNT",
  description,
  backTo = "/profile",
}: {
  children: ReactNode;
  title?: string;
  eyebrow?: string;
  description?: string;
  backTo?: string;
}) {
  return (
    <div className="dashboard-design">
          <PageLayout noPadding customHeader={<DashboardHeader />}>
            <div className="dash-content">
              {title && (
                <div className="dash-page-intro">
                  <DashboardLink to={backTo} className="dash-back">
                    <ArrowLeft size={16} aria-hidden="true" />
                    {backTo === "/profile" ? "Your dashboard" : "Back to list"}
                  </DashboardLink>
                  <p className="dash-eyebrow">{eyebrow}</p>
                  <h1>{title}</h1>
                  {description && <p>{description}</p>}
                </div>
              )}
              {children}
            </div>
          </PageLayout>
    </div>
  );
}
export function DashboardReveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={className}>
      {children}
    </Reveal>
  );
}
export function DashboardSectionTitle({
  title,
  eyebrow,
  to,
  action = "View all",
}: {
  title: string;
  eyebrow?: string;
  to?: string;
  action?: string;
}) {
  return (
    <div className="dash-section-heading">
      <div>
        {eyebrow && <p className="dash-eyebrow">{eyebrow}</p>}
        <h2>{title}</h2>
      </div>
      {to && (
        <DashboardLink to={to} className="dash-text-link">
          {action}
          <ArrowUpRight size={16} aria-hidden="true" />
        </DashboardLink>
      )}
    </div>
  );
}
export function DashboardEmpty({
  title,
  children,
  to = "/profile",
  action = "Your dashboard",
}: {
  title: string;
  children: ReactNode;
  to?: string;
  action?: string;
}) {
  return (
    <div className="dash-empty">
      <h2>{title}</h2>
      <p>{children}</p>
      <DashboardLink to={to} className="dash-text-link">
        {action}
        <ArrowUpRight size={16} aria-hidden="true" />
      </DashboardLink>
    </div>
  );
}
export function DashboardFacts({
  items,
}: {
  items: { label: string; value: ReactNode }[];
}) {
  return (
    <dl className="dash-facts">
      {items.map((item) => (
        <div key={item.label}>
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
