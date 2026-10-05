import { useMemo, useState } from "react";
import { Search, ChevronDown, ArrowUpRight } from "lucide-react";
import { Collapse } from "../components/motion/Collapse";
import {
  DashboardLayout,
  DashboardLink,
} from "../components/dashboard/DashboardLayout";
import {
  DASHBOARD_FAQS,
  DASHBOARD_HELP_CATEGORIES,
} from "../data/dashboardData";

export function HelpSupport() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<
    "All" | (typeof DASHBOARD_HELP_CATEGORIES)[number]
  >("All");
  const [expanded, setExpanded] = useState<string | null>(null);
  const faqs = useMemo(
    () =>
      DASHBOARD_FAQS.filter((faq) => {
        const matchesCategory = category === "All" || faq.category === category;
        const term = query.trim().toLowerCase();
        return (
          matchesCategory &&
          (!term ||
            `${faq.question} ${faq.answer}`.toLowerCase().includes(term))
        );
      }),
    [category, query],
  );

  return (
    <DashboardLayout
      title="How can we help?"
      description="Answers about gold, your stories and this demo account."
    >
      <div className="dash-detail-grid">
        <div className="dash-page-stack">
          <label className="dash-field">
            Search frequently asked questions
            <span className="dash-help-search">
              <Search size={18} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search gold, orders, payments…"
              />
            </span>
          </label>
          <div className="dash-tabs" role="group" aria-label="Help category">
            {(["All", ...DASHBOARD_HELP_CATEGORIES] as const).map((item) => (
              <button
                key={item}
                aria-pressed={category === item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <section className="dash-help-faqs">
            <h2>Frequently asked questions</h2>
            {faqs.length ? (
              faqs.map((faq) => (
                <div key={faq.id} className="dash-help-faq">
                  <button
                    aria-expanded={expanded === faq.id}
                    aria-controls={`faq-${faq.id}`}
                    onClick={() =>
                      setExpanded(expanded === faq.id ? null : faq.id)
                    }
                  >
                    {faq.question}
                    <ChevronDown size={18} aria-hidden="true" />
                  </button>
                  <Collapse id={`faq-${faq.id}`} open={expanded === faq.id}>
                    <p>{faq.answer}</p>
                  </Collapse>
                </div>
              ))
            ) : (
              <div className="dash-empty">
                <p role="status">
                  No matching answers. Try another search or category.
                </p>
                <button
                  className="dash-text-link"
                  onClick={() => {
                    setQuery("");
                    setCategory("All");
                  }}
                >
                  Show all answers
                </button>
              </div>
            )}
          </section>
        </div>
        <aside className="dash-record">
          <p className="dash-eyebrow">A LITTLE EXTRA HELP</p>
          <h2>Your question matters.</h2>
          <p className="dash-note">
            Keep a demo enquiry with your account. The form saves locally; it
            does not contact a support service.
          </p>
          <DashboardLink to="/help/contact" className="dash-text-link">
            Contact support
            <ArrowUpRight size={16} aria-hidden="true" />
          </DashboardLink>
          <DashboardLink to="/profile/orders" className="dash-account-link">
            Your order history
          </DashboardLink>
          <DashboardLink to="/terms" className="dash-account-link">
            Terms & policies
          </DashboardLink>
        </aside>
      </div>
    </DashboardLayout>
  );
}
