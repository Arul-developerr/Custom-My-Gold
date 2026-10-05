import { useState } from "react";
import {
  DashboardLayout,
  DashboardLink,
} from "../../components/dashboard/DashboardLayout";
import { useDashboardData } from "../../hooks/useDashboardData";
import { useMotionNavigate } from "../../hooks/useMotionNavigate";
import { NOTIFICATION_CATEGORIES } from "../../data/dashboardData";

export function ProfileSettings() {
  const { dashboardAccount, updateDashboardAccount, logout } =
    useDashboardData();
  const navigate = useMotionNavigate();
  const [message, setMessage] = useState("");
  const [confirmLogout, setConfirmLogout] = useState(false);
  const prefs = dashboardAccount.preferences;
  return (
    <DashboardLayout
      title="Your preferences"
      description="A dashboard that feels like yours. Changes are saved in this browser."
    >
      <div className="dash-detail-grid">
        <div className="dash-page-stack">
          <section className="dash-record">
            <h2>Dashboard</h2>
            <label className="dash-setting">
              <span>
                Hide portfolio values
                <small>Keep wealth totals concealed on this screen.</small>
              </span>
              <input
                type="checkbox"
                checked={prefs.hidePortfolio}
                onChange={(event) => {
                  updateDashboardAccount((account) => ({
                    ...account,
                    preferences: {
                      ...account.preferences,
                      hidePortfolio: event.target.checked,
                    },
                  }));
                  setMessage("Portfolio display preference saved.");
                }}
              />
            </label>
            <label className="dash-setting">
              <span>
                Preferred language
                <small>The current demo interface is in English.</small>
              </span>
              <select
                value={prefs.language}
                onChange={(event) => {
                  updateDashboardAccount((account) => ({
                    ...account,
                    preferences: {
                      ...account.preferences,
                      language: event.target.value as typeof prefs.language,
                    },
                  }));
                  setMessage("Preferred language saved.");
                }}
              >
                <option>English</option>
                <option>Tamil</option>
              </select>
            </label>
            <div className="dash-setting">
              <span>Currency</span>
              <strong>INR · ₹</strong>
            </div>
          </section>
          <section className="dash-record">
            <h2>Notifications</h2>
            <p className="dash-note">
              Choose which categories appear in your local notification inbox.
              No push or email messages are sent.
            </p>
            {NOTIFICATION_CATEGORIES.map((category) => (
              <label key={category} className="dash-setting">
                <span>{category}</span>
                <input
                  type="checkbox"
                  checked={prefs.notifications[category]}
                  onChange={(event) => {
                    updateDashboardAccount((account) => ({
                      ...account,
                      preferences: {
                        ...account.preferences,
                        notifications: {
                          ...account.preferences.notifications,
                          [category]: event.target.checked,
                        },
                      },
                    }));
                    setMessage(`${category} notification preference saved.`);
                  }}
                />
              </label>
            ))}
          </section>
          {message && (
            <p role="status" className="dash-message is-success">
              {message}
            </p>
          )}
        </div>
        <aside className="dash-page-stack">
          <section className="dash-record">
            <h2>Account & support</h2>
            <DashboardLink to="/profile/edit" className="dash-account-link">
              Edit personal information
            </DashboardLink>
            <DashboardLink to="/help" className="dash-account-link">
              Help & support
            </DashboardLink>
            <DashboardLink to="/privacy" className="dash-account-link">
              Privacy information
            </DashboardLink>
            <DashboardLink to="/terms" className="dash-account-link">
              Terms & policies
            </DashboardLink>
            <p className="dash-note">
              This frontend stores demo state locally. Biometric authentication
              and financial account security are not implemented here.
            </p>
          </section>
          <section className="dash-record">
            <h2>End your session</h2>
            {confirmLogout ? (
              <>
                <p>
                  Sign out of your demo account? Saved designs and orders remain
                  in this browser.
                </p>
                <div className="dash-form-actions">
                  <button
                    className="dash-primary"
                    onClick={() => {
                      logout();
                      navigate("/signin", { replace: true });
                    }}
                  >
                    Sign out
                  </button>
                  <button
                    className="dash-secondary"
                    onClick={() => setConfirmLogout(false)}
                  >
                    Stay signed in
                  </button>
                </div>
              </>
            ) : (
              <button
                className="dash-text-link dash-danger"
                onClick={() => setConfirmLogout(true)}
              >
                Sign out
              </button>
            )}
          </section>
        </aside>
      </div>
    </DashboardLayout>
  );
}
