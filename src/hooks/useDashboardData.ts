import { useMemo } from "react";
import { useApp } from "../context/AppContext";
import {
  dashboardNotifications,
  dashboardPortfolio,
  dashboardTransactions,
  sortedOrders,
} from "../data/dashboardData";
import { formatCurrency } from "../data/goldData";

export function useDashboardData() {
  const app = useApp();
  const portfolio = useMemo(
    () => dashboardPortfolio(app.balanceGrams, app.orders),
    [app.balanceGrams, app.orders],
  );
  const transactions = useMemo(
    () => dashboardTransactions(app.orders),
    [app.orders],
  );
  const orders = useMemo(() => sortedOrders(app.orders), [app.orders]);
  const notifications = useMemo(
    () =>
      dashboardNotifications(app.orders).filter(
        (note) => app.dashboardAccount.preferences.notifications[note.category],
      ),
    [app.orders, app.dashboardAccount.preferences.notifications],
  );
  const unread = notifications.filter(
    (note) => !app.dashboardAccount.readNotifications.includes(note.id),
  ).length;
  const portfolioMoney = (value: number) =>
    app.dashboardAccount.preferences.hidePortfolio
      ? "••••"
      : formatCurrency(value);
  return {
    ...app,
    portfolio,
    transactions,
    sortedOrders: orders,
    dashboardNotifications: notifications,
    unread,
    portfolioMoney,
  };
}
