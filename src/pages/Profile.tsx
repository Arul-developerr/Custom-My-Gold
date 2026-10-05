import { AccountProfileSummary } from '../components/dashboard/AccountProfileSummary';
import {
  DashboardLayout,
  DashboardReveal,
  DashboardSectionTitle,
  DashboardEmpty,
} from "../components/dashboard/DashboardLayout";
import {
  UserGreeting,
  PortfolioSummary,
  DashboardQuickActions,
  GoldHoldings,
  GoldStories,
  TransactionList,
  OrderList,
  AccountShortcuts,
} from "../components/dashboard/DashboardSections";
import { useDashboardData } from "../hooks/useDashboardData";

export function Profile() {
  const { transactions, sortedOrders } = useDashboardData();
  return (
    <DashboardLayout>
      <UserGreeting />
      <div className="dash-dashboard-grid">
        <div className="dash-primary-column">
          <PortfolioSummary />
          <DashboardQuickActions />
          <GoldHoldings />
          <DashboardReveal>
            <DashboardSectionTitle
              title="Recent activity"
              eyebrow="YOUR TRANSACTIONS"
              to="/profile/transactions"
            />
            {transactions.length ? (
              <TransactionList items={transactions.slice(0, 3)} />
            ) : (
              <DashboardEmpty
                title="Your journey is just beginning"
                to="/buy"
                action="Buy your first gold"
              >
                Your purchases will appear here.
              </DashboardEmpty>
            )}
          </DashboardReveal>
          <DashboardReveal>
            <DashboardSectionTitle
              title="Your orders"
              eyebrow="RECENT ORDERS"
              to="/profile/orders"
            />
            {sortedOrders.length ? (
              <OrderList items={sortedOrders.slice(0, 2)} />
            ) : (
              <DashboardEmpty
                title="No orders yet"
                to="/personalized-coin"
                action="Craft a coin"
              >
                Your gold orders will be kept together here.
              </DashboardEmpty>
            )}
          </DashboardReveal>
        </div>
        <aside className="dash-secondary-column">
          <GoldStories />
          <AccountProfileSummary />
          <AccountShortcuts />
        </aside>
      </div>
    </DashboardLayout>
  );
}
