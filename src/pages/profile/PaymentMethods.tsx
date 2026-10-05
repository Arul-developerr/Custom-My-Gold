import { useState } from "react";
import { CreditCard, Plus, Trash2 } from "lucide-react";
import {
  DashboardLayout,
  DashboardEmpty,
} from "../../components/dashboard/DashboardLayout";
import { useDashboardData } from "../../hooks/useDashboardData";
import {
  addDemoMethod,
  removeDefaultItem,
  setDefaultItem,
} from "../../data/dashboardData";
import type { DemoPaymentMethod } from "../../types/dashboard";

export function PaymentMethods() {
  const { dashboardAccount, updateDashboardAccount } = useDashboardData();
  const [kind, setKind] = useState<DemoPaymentMethod["kind"]>("UPI");
  const [message, setMessage] = useState("");
  const methods = dashboardAccount.paymentMethods;
  const exists = methods.some((method) => method.kind === kind);
  return (
    <DashboardLayout
      title="Payment preferences"
      description="Safe demo methods only. No card number, CVV or real UPI credential is collected or stored."
    >
      <div className="dash-toolbar">
        <label className="dash-sort">
          Demo method
          <select
            value={kind}
            onChange={(event) =>
              setKind(event.target.value as DemoPaymentMethod["kind"])
            }
          >
            <option>UPI</option>
            <option>Card</option>
          </select>
        </label>
        <button
          className="dash-primary"
          disabled={exists}
          onClick={() => {
            updateDashboardAccount((account) => ({
              ...account,
              paymentMethods: addDemoMethod(
                account.paymentMethods,
                kind,
                crypto.randomUUID(),
              ),
            }));
            setMessage(`Demo ${kind} method added.`);
          }}
        >
          <Plus size={17} aria-hidden="true" />
          {exists ? "Already added" : "Add demo method"}
        </button>
      </div>
      {message && (
        <p className="dash-message is-success" role="status">
          {message}
        </p>
      )}
      <div className="dash-page-stack">
        {methods.length ? (
          methods.map((method) => (
            <article className="dash-record" key={method.id}>
              <div className="dash-record-head">
                <h2>
                  <CreditCard size={20} aria-hidden="true" /> {method.kind}
                </h2>
                {method.isDefault && (
                  <span className="dash-default-tag">Default preference</span>
                )}
              </div>
              <p>{method.label}</p>
              <div className="dash-record-actions">
                {!method.isDefault && (
                  <button
                    onClick={() => {
                      updateDashboardAccount((account) => ({
                        ...account,
                        paymentMethods: setDefaultItem(
                          account.paymentMethods,
                          method.id,
                        ),
                      }));
                      setMessage(
                        `Demo ${method.kind} is your default preference.`,
                      );
                    }}
                  >
                    Set default
                  </button>
                )}
                <button
                  className="dash-danger"
                  onClick={() => {
                    updateDashboardAccount((account) => ({
                      ...account,
                      paymentMethods: removeDefaultItem(
                        account.paymentMethods,
                        method.id,
                      ),
                    }));
                    setMessage("Demo method removed.");
                  }}
                >
                  <Trash2 size={15} aria-hidden="true" />
                  Delete demo method
                </button>
              </div>
            </article>
          ))
        ) : (
          <DashboardEmpty title="No demo methods saved">
            Add a fictional UPI or card method to explore account preferences.
          </DashboardEmpty>
        )}
      </div>
      <p className="dash-note">
        This is a saved account preference. You still choose a demo payment
        method at checkout.
      </p>
    </DashboardLayout>
  );
}
