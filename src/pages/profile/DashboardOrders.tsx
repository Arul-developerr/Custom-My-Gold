import { useState } from "react";
import {
  DashboardLayout,
  DashboardEmpty,
} from "../../components/dashboard/DashboardLayout";
import { OrderList } from "../../components/dashboard/DashboardSections";
import { useDashboardData } from "../../hooks/useDashboardData";
import { ORDER_FILTERS } from "../../data/dashboardData";

export function DashboardOrders() {
  const { sortedOrders } = useDashboardData();
  const [tab, setTab] = useState<(typeof ORDER_FILTERS)[number]>("All");
  const filtered = sortedOrders.filter(
    (order) =>
      tab === "All" ||
      order.status ===
        (tab === "Active"
          ? "Processing"
          : tab === "Completed"
            ? "Delivered"
            : "Cancelled"),
  );
  return (
    <DashboardLayout
      title="Your gold orders"
      description="The things you invested in. The stories you made."
    >
      <div className="dash-tabs" role="group" aria-label="Order status">
        {ORDER_FILTERS.map((item) => (
          <button
            key={item}
            aria-pressed={tab === item}
            onClick={() => setTab(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="dash-note" role="status">
        {filtered.length} order{filtered.length === 1 ? "" : "s"}
      </p>
      {filtered.length ? (
        <OrderList items={filtered} />
      ) : (
        <>
          <DashboardEmpty
            title="No orders in this view"
            to="/personalized-coin"
            action="Craft your story"
          >
            Choose another status to browse your account history.
          </DashboardEmpty>
          <button className="dash-text-link" onClick={() => setTab("All")}>
            Show all orders
          </button>
        </>
      )}
    </DashboardLayout>
  );
}
