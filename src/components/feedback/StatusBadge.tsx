import type { OrderStatus } from "../../types";

const styles: Record<OrderStatus, string> = {
  Delivered: "bg-success-bg text-success-text",
  Processing: "bg-info-bg text-info-text",
  Cancelled: "bg-error-bg text-error-text",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-[12px] font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
}
