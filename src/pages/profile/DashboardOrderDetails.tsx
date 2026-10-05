import { addressText } from '../../utils/profileSetup';
import { useParams } from "react-router-dom";
import {
  DashboardLayout,
  DashboardEmpty,
  DashboardFacts,
  DashboardLink,
} from "../../components/dashboard/DashboardLayout";
import { useDashboardData } from "../../hooks/useDashboardData";
import { productName, receiptPath } from "../../data/dashboardData";
import { formatCurrency } from "../../data/goldData";
import {
  COIN_DESIGNS,
  COIN_FONTS,
  COIN_SYMBOLS,
} from "../../data/coinDesignData";
import { COIN_PURITIES } from "../../data/coinData";
import { getOccasion } from "../../data/occasionData";

export function DashboardOrderDetails() {
  const { orderId } = useParams();
  const { orders } = useDashboardData();
  const order = orders.find((item) => item.id.replace(/^#/, "") === orderId);
  if (!order)
    return (
      <DashboardLayout title="Order not found">
        <DashboardEmpty
          title="This order isn't available"
          to="/profile/orders"
          action="Back to orders"
        >
          Open an order from your saved account history.
        </DashboardEmpty>
      </DashboardLayout>
    );
  const receipt = receiptPath(order);
  const stages = [
    { label: "Order placed", description: order.date },
    ...(order.paymentStatus === "demo-paid"
      ? [
          {
            label: "Demo payment confirmed",
            description: "No real money charged",
          },
        ]
      : []),
    {
      label:
        order.status === "Delivered"
          ? "Delivered"
          : order.status === "Cancelled"
            ? "Cancelled"
            : "Processing",
      description:
        order.productType === "personalized-coin" &&
        order.status === "Processing"
          ? "Your coin is in the demo processing stage."
          : "Saved order status",
    },
  ];
  return (
    <DashboardLayout
      title={productName(order)}
      description={order.id}
      backTo="/profile/orders"
    >
      <div className="dash-detail-grid">
        <div className="dash-page-stack">
          <div className="dash-record">
            <div className="dash-record-head">
              <h2>Gold details</h2>
              <span
                className={`dash-status status-${order.status.toLowerCase()}`}
              >
                {order.status}
              </span>
            </div>
            <DashboardFacts
              items={[
                {
                  label: "Purity",
                  value: `${order.purity} · ${COIN_PURITIES.find((purity) => purity.id === order.purity)?.fineness || ""}`,
                },
                { label: "Weight", value: `${order.grams} g` },
                {
                  label: "Saved gold rate",
                  value: `${formatCurrency(order.pricingSnapshot?.pricePerGram ?? order.pricePerGram)}/g`,
                },
                { label: "Order date", value: order.date },
              ]}
            />
          </div>
          {order.deliveryAddress && <section className="dash-record"><h2>Delivery address</h2><p>{order.deliveryAddress.name}</p><p>{addressText(order.deliveryAddress)}</p></section>}
          {order.customization && (
            <div className="dash-record">
              <h2>Your personalization</h2>
              <p className="dash-note">
                {getOccasion(order.customization.occasion).label} ·{" "}
                {order.customization.gift
                  ? "Gift presentation"
                  : "Personal keepsake"}
              </p>
              <div className="dash-config">
                {(["front", "back"] as const).map((side) => {
                  const face = order.customization![side];
                  return (
                    <div key={side}>
                      <h3>{side === "front" ? "Front face" : "Back face"}</h3>
                      <DashboardFacts
                        items={[
                          {
                            label: "Message",
                            value: face.message || "Artwork only",
                          },
                          {
                            label: "Design",
                            value:
                              COIN_DESIGNS.find(
                                (item) => item.id === face.design,
                              )?.label || face.design,
                          },
                          {
                            label: "Font",
                            value:
                              COIN_FONTS.find((item) => item.id === face.font)
                                ?.label || face.font,
                          },
                          {
                            label: "Symbol",
                            value:
                              COIN_SYMBOLS.find(
                                (item) => item.id === face.symbol,
                              )?.label || "None",
                          },
                        ]}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          <div className="dash-record">
            <h2>Saved price breakdown</h2>
            <DashboardFacts
              items={[
                {
                  label: "Gold value",
                  value: formatCurrency(
                    order.pricingSnapshot?.metalValue ?? order.amount,
                  ),
                },
                { label: "Making / personalization", value: "Not included" },
                {
                  label: "Certification, delivery & taxes",
                  value: "Not included",
                },
                {
                  label:
                    order.type === "Sell"
                      ? "Amount received"
                      : "Total paid · demo",
                  value: formatCurrency(order.amount),
                },
                {
                  label: "Payment method",
                  value: order.paymentMethod || "Not recorded",
                },
                {
                  label: "Payment status",
                  value:
                    order.paymentStatus === "demo-paid"
                      ? "Demo paid"
                      : "Legacy demo record",
                },
              ]}
            />
            <p className="dash-note">
              Additional fees were not quoted or collected in this demo order.
            </p>
          </div>
        </div>
        <aside className="dash-page-stack">
          <div className="dash-record">
            <h2>Order journey</h2>
            <ol className="dash-timeline">
              {stages.map((stage) => (
                <li key={stage.label}>
                  {stage.label}
                  <small>{stage.description}</small>
                </li>
              ))}
            </ol>
            <p className="dash-note">
              Only recorded stages are shown. This demo does not track a
              physical shipment.
            </p>
          </div>
          {receipt ? (
            <DashboardLink to={receipt} className="dash-primary">
              View gold receipt
            </DashboardLink>
          ) : (
            <p className="dash-note">
              No payment receipt is available for this legacy demo order.
            </p>
          )}
          <DashboardLink to="/help/contact" className="dash-secondary">
            Help with this order
          </DashboardLink>
        </aside>
      </div>
    </DashboardLayout>
  );
}
