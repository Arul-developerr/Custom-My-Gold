import {
  DashboardLayout,
  DashboardReveal,
  DashboardSectionTitle,
  DashboardLink,
} from "../../components/dashboard/DashboardLayout";
import {
  PortfolioSummary,
  GoldHoldings,
  TransactionList,
} from "../../components/dashboard/DashboardSections";
import { GoldPerformanceChart } from "../../components/dashboard/GoldPerformanceChart";
import { useDashboardData } from "../../hooks/useDashboardData";
import { getCoinRate } from "../../data/coinData";
import { formatCurrency } from "../../data/goldData";
import { DEMO_OPENING_RATE } from "../../data/dashboardData";

export function Portfolio() {
  const { portfolio, transactions } = useDashboardData();
  return (
    <DashboardLayout
      title="Your gold portfolio"
      description="A clear view of your gold, its value and its journey."
    >
      <div className="dash-detail-grid">
        <div className="dash-page-stack">
          <PortfolioSummary />
          <DashboardReveal className="dash-panel">
            <GoldPerformanceChart value={portfolio.value} />
          </DashboardReveal>
          <GoldHoldings full />
        </div>
        <aside className="dash-page-stack">
          <div className="dash-record">
            <p className="dash-eyebrow">REFERENCE GOLD RATE</p>
            <h2>
              {formatCurrency(getCoinRate("24K"))}
              <small className="dash-note"> / g</small>
            </h2>
            <p>24K · 999.9 · static demo quote</p>
            <DashboardLink to="/prices" className="dash-text-link">
              Explore gold prices
            </DashboardLink>
          </div>
          <div className="dash-record">
            <h2>About these values</h2>
            <p className="dash-note">
              Current values use the shared demo quotes. Your purchases and
              transaction details retain the rate captured when you ordered.
            </p>
            <p className="dash-note">
              The opening demo balance uses an illustrative cost of{" "}
              {formatCurrency(DEMO_OPENING_RATE)}/g. It is not a verified
              investment ledger. Pending coins are excluded until delivered.
            </p>
            <p className="dash-note">
              Fees, taxes and delivery are not included in indicative metal
              values.
            </p>
          </div>
        </aside>
      </div>
      <DashboardReveal className="dash-portfolio-history">
        <DashboardSectionTitle
          title="Purchase history"
          to="/profile/transactions"
          action="View transactions"
        />
        <TransactionList items={transactions.slice(0, 5)} />
      </DashboardReveal>
    </DashboardLayout>
  );
}
