import { useState, type FormEvent } from "react";
import {
  DashboardLayout,
  DashboardEmpty,
  DashboardLink,
} from "../../components/dashboard/DashboardLayout";
import { useDashboardData } from "../../hooks/useDashboardData";
import { formatCurrency } from "../../data/goldData";
import type { SavingsFrequency } from "../../types";

export function DashboardSavings() {
  const {
    savingsPlan,
    setSavingsPlan,
    dashboardAccount,
    updateDashboardAccount,
  } = useDashboardData();
  const [amount, setAmount] = useState(String(savingsPlan?.amount || 500));
  const [frequency, setFrequency] = useState<SavingsFrequency>(
    savingsPlan?.frequency || "monthly",
  );
  const [goal, setGoal] = useState(String(dashboardAccount.monthlyGoal));
  const [autoSave, setAutoSave] = useState(savingsPlan?.autoSave || false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const save = (event: FormEvent) => {
    event.preventDefault();
    const value = Number(amount),
      target = Number(goal);
    if (
      !Number.isFinite(value) ||
      value < 1 ||
      value > 1000000 ||
      !Number.isFinite(target) ||
      target < 1 ||
      target > 10000000
    ) {
      setError(
        "Choose a contribution between ₹1 and ₹10,00,000 and a monthly goal between ₹1 and ₹1,00,00,000.",
      );
      return;
    }
    setSavingsPlan({
      amount: value,
      frequency,
      autoSave,
      active: savingsPlan?.active ?? true,
    });
    updateDashboardAccount((account) => ({ ...account, monthlyGoal: target }));
    setError("");
    setMessage("Your demo savings preferences have been saved.");
  };
  return (
    <DashboardLayout
      title="Your gold savings"
      description="A regular habit, on your own terms. This demo saves a plan preference and does not execute investments."
    >
      {!savingsPlan ? (
        <DashboardEmpty
          title="Start with a small step"
          to="/save"
          action="Choose a savings plan"
        >
          Use the existing savings flow to create your first plan.
        </DashboardEmpty>
      ) : (
        <div className="dash-detail-grid">
          <form className="dash-form dash-record" onSubmit={save}>
            <h2>
              {formatCurrency(savingsPlan.amount)} · {savingsPlan.frequency}
            </h2>
            <p>
              {savingsPlan.active ? "Active demo plan" : "Paused demo plan"}
            </p>
            <label className="dash-field">
              Contribution amount (₹)
              <input
                type="number"
                min="1"
                max="1000000"
                required
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
              />
            </label>
            <label className="dash-field">
              Frequency
              <select
                value={frequency}
                onChange={(event) =>
                  setFrequency(event.target.value as SavingsFrequency)
                }
              >
                {["daily", "weekly", "monthly", "custom"].map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
            <label className="dash-field">
              Monthly savings goal (₹)
              <input
                type="number"
                min="1"
                max="10000000"
                required
                value={goal}
                onChange={(event) => setGoal(event.target.value)}
              />
            </label>
            <label className="dash-setting">
              <span>
                Auto-save preference
                <small>Demo preference only; no automatic charges.</small>
              </span>
              <input
                type="checkbox"
                checked={autoSave}
                onChange={(event) => setAutoSave(event.target.checked)}
              />
            </label>
            {error && (
              <p role="alert" className="dash-error">
                {error}
              </p>
            )}
            <div className="dash-form-actions">
              <button className="dash-primary" type="submit">
                Save plan changes
              </button>
              <DashboardLink to="/profile" className="dash-secondary">
                Cancel
              </DashboardLink>
            </div>
          </form>
          <aside className="dash-record">
            <h2>Keep it flexible</h2>
            <p className="dash-note">
              Pause and resume the saved plan preference at any time. There is
              no scheduled next payment in this frontend demo.
            </p>
            <button
              className="dash-secondary"
              onClick={() => {
                setSavingsPlan({ ...savingsPlan, active: !savingsPlan.active });
                setMessage(
                  savingsPlan.active
                    ? "Your savings plan is paused."
                    : "Your savings plan is active again.",
                );
              }}
            >
              {savingsPlan.active ? "Pause plan" : "Resume plan"}
            </button>
            <DashboardLink to="/save" className="dash-text-link">
              Explore savings plans
            </DashboardLink>
          </aside>
        </div>
      )}
      {message && (
        <p className="dash-message is-success" role="status">
          {message}
        </p>
      )}
    </DashboardLayout>
  );
}
