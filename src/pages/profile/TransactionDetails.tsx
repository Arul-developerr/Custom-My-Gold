import { useParams } from "react-router-dom";
import {
  DashboardLayout,
  DashboardEmpty,
  DashboardFacts,
  DashboardLink,
} from "../../components/dashboard/DashboardLayout";
import { useDashboardData } from "../../hooks/useDashboardData";
import { formatCurrency } from "../../data/goldData";
import { orderPath, receiptPath } from "../../data/dashboardData";

export function TransactionDetails() {
  const { transactionId } = useParams();
  const { transactions } = useDashboardData();
  const transaction = transactions.find((item) => item.id === transactionId);
  if (!transaction)
    return (
      <DashboardLayout title="Transaction not found">
        <DashboardEmpty
          title="This record isn't available"
          to="/profile/transactions"
          action="Back to transactions"
        >
          Choose a transaction from your account history.
        </DashboardEmpty>
      </DashboardLayout>
    );
  const receipt = receiptPath(transaction.orders[0]);
  return (
    <DashboardLayout
      title={transaction.title}
      backTo="/profile/transactions"
      description="Saved at purchase time. Historical values are never repriced."
    >
      <div className="dash-page-stack">
        <div className="dash-record">
          <p className="dash-eyebrow">
            {transaction.status} · DEMO TRANSACTION
          </p>
          <strong className="dash-wealth">
            {formatCurrency(transaction.amount)}
          </strong>
          <DashboardFacts
            items={[
              { label: "Transaction reference", value: transaction.id },
              { label: "Date / time", value: transaction.date },
              { label: "Transaction type", value: transaction.category },
              {
                label: "Total gold weight",
                value: `${transaction.grams.toFixed(4)} g`,
              },
              {
                label: "Payment method",
                value: transaction.orders[0].paymentMethod || "Not recorded",
              },
            ]}
          />
        </div>
        {transaction.orders.map((order) => (
          <div className="dash-record" key={order.id}>
            <h2>{order.id}</h2>
            <DashboardFacts
              items={[
                { label: "Purity", value: order.purity },
                { label: "Weight", value: `${order.grams} g` },
                {
                  label: "Purchase-time gold rate",
                  value: `${formatCurrency(order.pricingSnapshot?.pricePerGram ?? order.pricePerGram)}/g`,
                },
                { label: "Saved amount", value: formatCurrency(order.amount) },
                {
                  label: "Payment status",
                  value:
                    order.paymentStatus === "demo-paid"
                      ? "Demo paid · no real charge"
                      : "Legacy demo record",
                },
              ]}
            />
            <DashboardLink to={orderPath(order)} className="dash-text-link">
              View order
            </DashboardLink>
          </div>
        ))}
        {receipt ? (
          <DashboardLink to={receipt} className="dash-primary">
            View gold receipt
          </DashboardLink>
        ) : (
          <p className="dash-note">
            This legacy demo transaction has no payment receipt.
          </p>
        )}
      </div>
    </DashboardLayout>
  );
}
