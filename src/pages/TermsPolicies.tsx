import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  FileText,
  ShieldCheck,
  Truck,
  CreditCard,
  ShieldQuestion,
} from "lucide-react";
import { DashboardLayout } from "../components/dashboard/DashboardLayout";
import { Collapse } from "../components/motion/Collapse";

const POLICIES = [
  {
    icon: FileText,
    title: "Terms of Use",
    description: "How this CUSTOM MY GOLD demonstration works.",
    body: "This frontend is a demonstration. Demo payments create local order records; no real gold purchase, custody service or investment is executed. Illustrative portfolio values are not a verified financial account.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy Policy",
    description:
      "Learn how we collect, use and protect your personal information.",
    body: "Your demo profile, optional photograph, addresses, designs and preferences are stored in this browser. This app does not encrypt browser storage or provide production identity verification. The dashboard does not upload these details to a backend. Clearing browser data removes local preferences.",
  },
  {
    icon: FileText,
    title: "Refund & Cancellation Policy",
    description: "Understand our refund and cancellation terms.",
    body: "Cancellation changes a local demo order status only. No real payment was collected and no real refund is issued. A cancelled record is not treated as a confirmed refund in transaction filters.",
  },
  {
    icon: Truck,
    title: "Shipping & Delivery Policy",
    description: "Get details about order processing and delivery.",
    body: "This frontend does not dispatch gold, book couriers or track physical shipments. Saved addresses are account demonstration data. Order timelines show only the stages held in the local record.",
  },
  {
    icon: CreditCard,
    title: "Payment Policy",
    description: "Information on accepted payment methods and related terms.",
    body: "Checkout simulates UPI, card, net banking and wallet payments without a gateway or real charge. Use fictional input values. Saved dashboard methods contain fixed masked demo labels, never real card numbers, CVVs or UPI credentials.",
  },
  {
    icon: ShieldCheck,
    title: "Security Policy",
    description: "Know how we keep your account and transactions secure.",
    body: "The demo sign-in is not production authentication. Biometric security, two-factor authentication, encrypted storage and real financial account protection are not implemented in this frontend. Hiding portfolio values is a display preference.",
  },
  {
    icon: ShieldQuestion,
    title: "Grievance Redressal Policy",
    description: "Details on how to raise and resolve complaints.",
    body: "The support form saves a request in this browser for demonstration. It does not send an email or contact a support service. You can review your saved request reference after submitting.",
  },
];

export function TermsPolicies() {
  const [params] = useSearchParams();
  const selected =
    params.get("section") === "privacy"
      ? 1
      : params.get("section") === "terms"
        ? 0
        : null;
  return (
    <PolicySections
      key={params.get("section") || "all"}
      initialSection={selected}
    />
  );
}

function PolicySections({ initialSection }: { initialSection: number | null }) {
  const [openIndex, setOpenIndex] = useState<number | null>(initialSection);

  return (
    <DashboardLayout
      title="Terms & policies"
      description="How this demonstration handles your account and orders."
    >
      <p className="dash-note">
        Demo information only. Production legal and service policies have not
        been supplied.
      </p>

      <div className="dash-page-stack dash-record-list">
        {POLICIES.map((policy, i) => (
          <div key={policy.title} className="dash-help-faq">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              aria-expanded={openIndex === i}
              aria-controls={`policy-${i}`}
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-300/25 text-gold-600">
                <policy.icon size={18} aria-hidden="true" />
              </div>
              <div className="flex-1">
                <div className="text-[14px] font-semibold text-ink-900">
                  {policy.title}
                </div>
                <div className="text-[12px] text-muted-500">
                  {policy.description}
                </div>
              </div>
            </button>
            <Collapse id={`policy-${i}`} open={openIndex === i}>
              <p>{policy.body}</p>
            </Collapse>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
