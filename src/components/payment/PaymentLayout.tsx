import type { ReactNode } from 'react';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { PageLayout } from '../layout/PageLayout';
import { BrandMark } from '../ui/Logo';
import { useMotionNavigate } from '../../hooks/useMotionNavigate';
import './payment.css';

export function PaymentLayout({ children, backTo, title }: { children: ReactNode; backTo: string; title: string }) {
  const navigate = useMotionNavigate();
  return <div className="payment-design"><PageLayout showNav={false} noPadding customHeader={<header className="payment-header"><button aria-label="Back" onClick={() => navigate(backTo)}><ArrowLeft size={20} /></button><div><BrandMark size={32} /><span>CUSTOM MY GOLD<small>TURNING GOLD INTO YOUR FUTURE</small></span></div><ShieldCheck size={21} aria-hidden="true" /></header>}><div className="payment-body"><p className="payment-eyebrow">YOUR NEXT CHAPTER</p><h1>{title}</h1>{children}</div></PageLayout></div>;
}
