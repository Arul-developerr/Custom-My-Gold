import { Gift, ShieldCheck, Tag } from "lucide-react";

const BENEFITS = [
  { title: "100% Secure", body: "Your investment is safe with us.", icon: ShieldCheck },
  { title: "Transparent Pricing", body: "No hidden charges.", icon: Tag },
  { title: "Easy & Hassle-free", body: "Start investing in minutes.", icon: Gift },
];

export function TrustFeatures() {
  return <section className="invest-trust" aria-label="Investment benefits">{BENEFITS.map(({ title, body, icon: Icon }) => <div key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{body}</p></div>)}</section>;
}
