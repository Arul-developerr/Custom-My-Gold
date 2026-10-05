import { useState } from "react";
import {
  DashboardLayout,
  DashboardLink,
  DashboardEmpty,
} from "../../components/dashboard/DashboardLayout";
import { useDashboardData } from "../../hooks/useDashboardData";
import { NOTIFICATION_CATEGORIES } from "../../data/dashboardData";
import type { NotificationCategory } from "../../types/dashboard";

export function Notifications() {
  const {
    dashboardNotifications,
    dashboardAccount,
    updateDashboardAccount,
    unread,
    clearNotifications,
  } = useDashboardData();
  const [category, setCategory] = useState<"All" | NotificationCategory>("All");
  const list = dashboardNotifications.filter(
    (note) => category === "All" || note.category === category,
  );
  const read = (id: string) =>
    updateDashboardAccount((account) => ({
      ...account,
      readNotifications: Array.from(
        new Set([...account.readNotifications, id]),
      ),
    }));
  return (
    <DashboardLayout
      title="Your notifications"
      description="Saved order activity and account updates. No live alerts or push messages."
    >
      <div className="dash-toolbar">
        <div
          className="dash-tabs"
          role="group"
          aria-label="Notification category"
        >
          {(["All", ...NOTIFICATION_CATEGORIES] as const).map((item) => (
            <button
              key={item}
              aria-pressed={item === category}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <button
          className="dash-text-link"
          disabled={!unread}
          onClick={() => {
            updateDashboardAccount((account) => ({
              ...account,
              readNotifications: Array.from(
                new Set([
                  ...account.readNotifications,
                  ...dashboardNotifications.map((note) => note.id),
                ]),
              ),
            }));
            clearNotifications();
          }}
        >
          Mark all as read
        </button>
      </div>
      <p role="status" className="dash-note">
        {unread} unread notification{unread === 1 ? "" : "s"}
      </p>
      {list.length ? (
        list.map((note) => {
          const isRead = dashboardAccount.readNotifications.includes(note.id);
          return (
            <article
              className={`dash-notification ${isRead ? "" : "unread"}`}
              key={note.id}
            >
              <div>
                <p className="dash-eyebrow">
                  {note.category} · {isRead ? "Read" : "Unread"}
                </p>
                <h2>{note.title}</h2>
                <p>{note.body}</p>
                <small>{note.date}</small>
                <DashboardLink
                  to={note.to}
                  className="dash-text-link"
                  onNavigate={() => read(note.id)}
                >
                  View details
                </DashboardLink>
              </div>
              <button
                onClick={() =>
                  updateDashboardAccount((account) => ({
                    ...account,
                    readNotifications: isRead
                      ? account.readNotifications.filter((id) => id !== note.id)
                      : Array.from(
                          new Set([...account.readNotifications, note.id]),
                        ),
                  }))
                }
              >
                {isRead ? "Mark unread" : "Mark read"}
              </button>
            </article>
          );
        })
      ) : (
        <DashboardEmpty
          title="Nothing in this category"
          to="/profile/settings"
          action="Notification preferences"
        >
          There are no recorded updates in this category, or it is switched off
          in your preferences.
        </DashboardEmpty>
      )}
    </DashboardLayout>
  );
}
