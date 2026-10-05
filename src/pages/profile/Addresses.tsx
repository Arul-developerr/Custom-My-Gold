import { addressErrors } from '../../utils/profileSetup';
import { useState, type FormEvent } from "react";
import { MapPin, Plus, Pencil, Trash2 } from "lucide-react";
import {
  DashboardLayout,
  DashboardEmpty,
} from "../../components/dashboard/DashboardLayout";
import { useDashboardData } from "../../hooks/useDashboardData";
import {
  upsertAddress,
  removeDefaultItem,
  setDefaultItem,
} from "../../data/dashboardData";
import type { DashboardAddress } from "../../types/dashboard";

export function Addresses() {
  const { user, dashboardAccount, updateDashboardAccount } = useDashboardData();
  const addresses = dashboardAccount.addresses.filter(address => !address.isDraft);
  const [editing, setEditing] = useState<DashboardAddress | null>(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [remove, setRemove] = useState<string | null>(null);
  const start = (address?: DashboardAddress) => {
    setEditing(
      address || {
        id: crypto.randomUUID(),
        label: "Home",
        name: user.fullName,
        line: "",
        city: user.city || "",
        postalCode: "",
        line2: "", state: "", country: "India",
        isDefault: addresses.length === 0,
      },
    );
    setError("");
    setMessage("");
  };
  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!editing) return;
    const issues = addressErrors(editing);
    if (!editing.name.trim() || Object.keys(issues).length) {
      setError(!editing.name.trim() ? 'Enter the recipient name.' : Object.values(issues)[0]); return;
    }
    try { updateDashboardAccount((account) => ({
      ...account,
      addresses: upsertAddress(account.addresses, {
        ...editing,
        name: editing.name.trim(),
        line: editing.line.trim(),
        city: editing.city.trim(),
      }),
    }), true); } catch { setError("Your address could not be saved. Please try again."); return; }
    setEditing(null);
    setMessage("Address saved in this browser.");
  };
  return (
    <DashboardLayout
      title="Your addresses"
      description="Delivery details for your demo account. Adding an address does not schedule delivery."
    >
      {message && (
        <p className="dash-message is-success" role="status">
          {message}
        </p>
      )}
      {editing ? (
        <form className="dash-form dash-record" onSubmit={save}>
          <h2>
            {dashboardAccount.addresses.some((item) => item.id === editing.id)
              ? "Edit address"
              : "Add an address"}
          </h2>
          <label className="dash-field">
            Address label
            <select
              value={editing.label}
              onChange={(event) =>
                setEditing({
                  ...editing,
                  label: event.target.value as DashboardAddress["label"],
                })
              }
            >
              {["Home", "Work", "Other"].map((label) => (
                <option key={label}>{label}</option>
              ))}
            </select>
          </label>
          {(
            [
              { key: "name", label: "Recipient", complete: "name" },
              {
                key: "line",
                label: "Street address",
                complete: "street-address",
              },
              { key: "line2", label: "Address line 2 (optional)", complete: "address-line2" },
              { key: "city", label: "City", complete: "address-level2" },
              { key: "state", label: "State / region", complete: "address-level1" },
              { key: "country", label: "Country", complete: "country-name" },
              { key: "postalCode", label: "PIN code", complete: "postal-code" },
            ] as const
          ).map((field) => (
            <label className="dash-field" key={field.key}>
              {field.label}
              <input
                required={field.key !== "line2"}
                value={editing[field.key] ?? ""}
                onChange={(event) =>
                  setEditing({ ...editing, [field.key]: event.target.value })
                }
                autoComplete={field.complete}
                inputMode={field.key === "postalCode" && editing.country?.toLowerCase() === "india" ? "numeric" : "text"}
                maxLength={field.key === "postalCode" ? 12 : 180}
                
              />
            </label>
          ))}
          <label className="dash-setting">
            <span>Set as default</span>
            <input
              type="checkbox"
              checked={editing.isDefault}
              onChange={(event) =>
                setEditing({ ...editing, isDefault: event.target.checked })
              }
            />
          </label>
          {error && (
            <p role="alert" className="dash-error">
              {error}
            </p>
          )}
          <div className="dash-form-actions">
            <button className="dash-primary" type="submit">
              Save address
            </button>
            <button
              type="button"
              className="dash-secondary"
              onClick={() => setEditing(null)}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <button className="dash-primary" onClick={() => start()}>
            <Plus size={17} aria-hidden="true" />
            Add address
          </button>
          <div className="dash-page-stack dash-record-list">
            {addresses.length ? (
              addresses.map((address) => (
                <article className="dash-record" key={address.id}>
                  <div className="dash-record-head">
                    <h2>
                      <MapPin size={17} aria-hidden="true" /> {address.label}
                    </h2>
                    {address.isDefault && (
                      <span className="dash-default-tag">Default</span>
                    )}
                  </div>
                  <h3>{address.name}</h3>
                  <p>
                    {address.line}{address.line2 && `, ${address.line2}`}
                    <br />
                    {[address.city, address.state, address.postalCode, address.country ?? "India"].filter(Boolean).join(" · ")}
                  </p>
                  {remove === address.id ? (
                    <div className="dash-message">
                      <p>Remove this saved address?</p>
                      <div className="dash-record-actions">
                        <button
                          className="dash-danger"
                          onClick={() => {
                            updateDashboardAccount((account) => ({
                              ...account,
                              addresses: removeDefaultItem(
                                account.addresses,
                                address.id,
                              ),
                            }));
                            setRemove(null);
                            setMessage("Address removed.");
                          }}
                        >
                          Remove address
                        </button>
                        <button onClick={() => setRemove(null)}>
                          Keep address
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="dash-record-actions">
                      <button onClick={() => start(address)}>
                        <Pencil size={15} aria-hidden="true" />
                        Edit
                      </button>
                      <button
                        className="dash-danger"
                        onClick={() => setRemove(address.id)}
                      >
                        <Trash2 size={15} aria-hidden="true" />
                        Delete
                      </button>
                      {!address.isDefault && (
                        <button
                          onClick={() => {
                            updateDashboardAccount((account) => ({
                              ...account,
                              addresses: setDefaultItem(
                                account.addresses,
                                address.id,
                              ),
                            }));
                            setMessage(
                              `${address.label} is your default address.`,
                            );
                          }}
                        >
                          Set default
                        </button>
                      )}
                    </div>
                  )}
                </article>
              ))
            ) : (
              <DashboardEmpty
                title="A place for your gold"
                action="Back to dashboard"
              >
                No addresses have been saved yet. Use Add address to keep
                delivery details here.
              </DashboardEmpty>
            )}
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
