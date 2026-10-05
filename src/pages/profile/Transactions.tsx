import { useMemo, useState } from "react";
import {
  DashboardLayout,
  DashboardEmpty,
} from "../../components/dashboard/DashboardLayout";
import { TransactionList } from "../../components/dashboard/DashboardSections";
import { useDashboardData } from "../../hooks/useDashboardData";
import { TRANSACTION_FILTERS } from "../../data/dashboardData";

export function Transactions() {
  const { transactions } = useDashboardData();
  const [filter, setFilter] =
    useState<(typeof TRANSACTION_FILTERS)[number]>("All");
  const [sort, setSort] = useState("Latest");
  const filtered = useMemo(
    () =>
      [
        ...transactions.filter(
          (item) => filter === "All" || item.category === filter,
        ),
      ].sort((a, b) =>
        sort === "Highest Amount"
          ? b.amount - a.amount
          : sort === "Oldest"
            ? a.timestamp - b.timestamp
            : b.timestamp - a.timestamp,
      ),
    [transactions, filter, sort],
  );
  return (
    <DashboardLayout
      title="Your transactions"
      description="Every record, with the original purchase details. Demo activity only."
    >
      <div className="dash-toolbar">
        <div className="dash-tabs" role="group" aria-label="Transaction type">
          {TRANSACTION_FILTERS.map((item) => (
            <button
              key={item}
              aria-pressed={item === filter}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <label className="dash-sort">
          Sort
          <select
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            {["Latest", "Oldest", "Highest Amount"].map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </label>
      </div>
      <p className="dash-note" role="status">
        {filtered.length} transaction{filtered.length === 1 ? "" : "s"}
      </p>
      {filtered.length ? (
        <TransactionList items={filtered} />
      ) : (
        <>
          <DashboardEmpty
            title="No matching transactions"
            to="/buy"
            action="Explore gold"
          >
            {filter === "Refund"
              ? "No confirmed refunds are recorded. A cancelled order does not imply a refund."
              : "Try another filter, or begin your gold journey."}
          </DashboardEmpty>
          <button className="dash-text-link" onClick={() => setFilter("All")}>
            Show all transactions
          </button>
        </>
      )}
    </DashboardLayout>
  );
}
