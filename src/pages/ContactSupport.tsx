import { useState, type FormEvent } from "react";
import {
  DashboardLayout,
  DashboardLink,
} from "../components/dashboard/DashboardLayout";
import { useDashboardData } from "../hooks/useDashboardData";

export function ContactSupport() {
  const { user, dashboardAccount, updateDashboardAccount } = useDashboardData();
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [reference, setReference] = useState("");
  const save = (event: FormEvent) => {
    event.preventDefault();
    if (!subject.trim() || !message.trim()) {
      setError("Enter a subject and a message.");
      return;
    }
    const id = `CMG-HELP-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;
    updateDashboardAccount((account) => ({
      ...account,
      supportRequests: [
        {
          id,
          subject: subject.trim(),
          message: message.trim(),
          createdAt: new Date().toISOString(),
        },
        ...account.supportRequests,
      ].slice(0, 50),
    }));
    setReference(id);
    setError("");
    setSubject("");
    setMessage("");
  };
  return (
    <DashboardLayout
      title="How can we help?"
      description="Save a demo support request. No message is sent to a support service."
      backTo="/help"
    >
      {reference && (
        <div role="status" className="dash-message is-success">
          Request saved in this browser. Reference: {reference}
        </div>
      )}
      <form className="dash-form" onSubmit={save}>
        <p className="dash-note">
          For {user.fullName}. Avoid including passwords, card details or
          identity documents.
        </p>
        <label className="dash-field">
          Subject
          <input
            required
            maxLength={120}
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
          />
        </label>
        <label className="dash-field">
          Your message
          <textarea
            required
            rows={5}
            maxLength={5000}
            value={message}
            onChange={(event) => setMessage(event.target.value)}
          />
        </label>
        {error && (
          <p role="alert" className="dash-error">
            {error}
          </p>
        )}
        <div className="dash-form-actions">
          <button className="dash-primary" type="submit">
            Save demo request
          </button>
          <DashboardLink to="/help" className="dash-secondary">
            Back to help
          </DashboardLink>
        </div>
      </form>
      {dashboardAccount.supportRequests.length > 0 && (
        <section className="dash-record-list">
          <h2>Your saved requests</h2>
          <div className="dash-page-stack dash-record-list">
            {dashboardAccount.supportRequests.map((request) => (
              <article className="dash-record" key={request.id}>
                <h3>{request.subject}</h3>
                <p>
                  {request.id} ·{" "}
                  {new Date(request.createdAt).toLocaleDateString("en-IN", {
                    timeZone: "Asia/Kolkata",
                  })}
                </p>
                <details className="dash-chart-data">
                  <summary>View message</summary>
                  <p>{request.message}</p>
                </details>
              </article>
            ))}
          </div>
        </section>
      )}
    </DashboardLayout>
  );
}
