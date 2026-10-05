import { useMotionNavigate } from "../hooks/useMotionNavigate";
import { useState } from "react";
import { useParams } from "react-router-dom";
import { PageLayout } from "../components/layout/PageLayout";
import { StatusBadge } from "../components/feedback/StatusBadge";
import { BrandMark } from "../components/ui/Logo";
import { SecondaryButton } from "../components/ui/Button";
import { useApp } from "../context/AppContext";
import { formatCurrency } from "../data/goldData";
import { CoinConfigurationDetails } from '../components/craft/CoinConfigurationDetails';
import { addressText } from '../utils/profileSetup';
import { COIN_PURITIES } from '../data/coinData';
import '../components/craft/craft.css';

export function OrderDetail() {
  const { orderId } = useParams();
  const navigate = useMotionNavigate();
  const { orders, cancelOrder } = useApp();
  const [confirming, setConfirming] = useState(false);
  const order = orders.find((o) => o.id === `#${orderId}`);

  if (!order) {
    return (
      <PageLayout backTo="/orders" backLabel="My Orders">
        <p className="mt-8 text-center text-[14px] text-muted-500">Order not found.</p>
      </PageLayout>
    );
  }

  return (
    <PageLayout backTo="/orders" backLabel="My Orders" showNav={false}>
      <div className="flex flex-col items-center py-4 text-center">
        <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-gold-300/25">
          <BrandMark size={30} />
        </div>
        <h1 className="font-display text-[22px] text-forest-800">{order.productType === 'personalized-coin' ? 'Personalized Coin Order' : `${order.type} Order`}</h1>
        <div className="mt-2">
          <StatusBadge status={order.status} />
        </div>
      </div>

      <div className="rounded-2xl border border-line-200 bg-white p-4">
        <Row label="Order ID" value={order.id} />
        <Row label="Date" value={order.date} />
        <Row label="Gold Type" value={order.productType === 'personalized-coin' ? `${order.purity} | ${COIN_PURITIES.find(item => item.id === order.purity)?.fineness} Purity` : `${order.purity} | 999 Purity`} />
        <Row label="Quantity" value={`${order.grams.toFixed(4)} g`} />
        <Row label="Price per gram" value={formatCurrency(order.pricePerGram)} />
        <Row label={order.type === "Sell" ? "Amount Received" : "Amount Paid"} value={formatCurrency(order.amount)} />
        {order.paymentMethod && <Row label="Payment Method" value={order.paymentMethod} last />}
      </div>

      {order.deliveryAddress && <section className="mt-4 rounded-2xl border border-line-200 bg-white p-4"><h2 className="font-display text-lg mb-2">Delivery address</h2><p className="text-sm">{order.deliveryAddress.name}<br />{addressText(order.deliveryAddress)}</p></section>}
      {order.customization && <section className="mt-4" aria-label="Your saved coin customization"><CoinConfigurationDetails config={order.customization} /></section>}
      {order.transactionId && <section className="mt-4 rounded-2xl border border-line-200 bg-white p-4"><Row label="Transaction ID" value={order.transactionId} /><Row label="Payment Status" value="Demo Paid — no real charge" last /><button className="mt-3 min-h-11 w-full rounded-full border border-gold-500 text-sm font-semibold text-forest-800" onClick={() => navigate(`/order/success?transaction=${encodeURIComponent(order.transactionId!)}`)}>View Gold Receipt</button></section>}

      {order.status === "Processing" && (
        <div className="mt-5">
          {confirming ? (
            <div className="rounded-2xl border border-error-text/30 bg-error-bg p-4">
              <p className="mb-3 text-[13px] text-ink-900">
                Are you sure you want to cancel this order? This cannot be undone.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setConfirming(false)}
                  className="flex-1 rounded-full border border-line-200 bg-white py-2.5 text-[13px] font-semibold text-ink-700"
                >
                  Keep Order
                </button>
                <button
                  onClick={() => {
                    cancelOrder(order.id);
                    setConfirming(false);
                  }}
                  className="flex-1 rounded-full bg-error-text py-2.5 text-[13px] font-semibold text-white"
                >
                  Cancel Order
                </button>
              </div>
            </div>
          ) : (
            <SecondaryButton onClick={() => setConfirming(true)} icon={false} className="!border-error-text !text-error-text">
              Cancel This Order
            </SecondaryButton>
          )}
        </div>
      )}

      <button
        onClick={() => navigate("/help")}
        className="mt-5 w-full text-center text-[13px] font-semibold text-forest-800"
      >
        Need help with this order?
      </button>
    </PageLayout>
  );
}

function Row({ label, value, last = false }: { label: string; value: string; last?: boolean }) {
  return (
    <div className={`flex items-center justify-between py-2.5 ${last ? "" : "border-b border-line-100"}`}>
      <span className="text-[13px] text-muted-500">{label}</span>
      <span className="text-[13px] font-semibold text-ink-900">{value}</span>
    </div>
  );
}
