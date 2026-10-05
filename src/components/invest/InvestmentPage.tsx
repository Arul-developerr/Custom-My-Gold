import { LoadingImage } from '../loading/LoadingImage';
import { useEffect, useId, type ReactNode, type Ref } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { animate, m, useMotionValue, useTransform } from 'framer-motion';
import { ArrowLeft, ArrowRight, Check, Info, ShieldCheck } from 'lucide-react';
import { PageLayout } from '../layout/PageLayout';
import { MobileHeader } from '../home/MobileHeader';
import { Reveal } from '../motion/Reveal';
import { SharedTabIndicator } from '../motion/SharedTabIndicator';
import { useMotionSettings } from '../motion/useMotionSettings';
import { useMotionNavigate } from '../../hooks/useMotionNavigate';
import { DEMO_DISCLOSURE } from '../../data/investmentProducts';
import { investmentMoney } from '../../utils/investments';
import '../../styles/investment-products.css';

export function InvestmentLink({ children, back = false, onClick, ...props }: LinkProps & { back?: boolean }) {
  const navigate = useMotionNavigate();
  return <Link {...props} onClick={event => {
    onClick?.(event);
    if (event.defaultPrevented || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(props.to, undefined, back ? 'back' : 'primary');
  }}>{children}</Link>;
}
export function InvestmentPage({ title, eyebrow, description, children, backTo = '/invest' }: { title: string; eyebrow: string; description: string; children: ReactNode; backTo?: string | null }) {
  return <div className="investment-product-design"><PageLayout customHeader={<MobileHeader searchId="investment-search" />} noPadding>
    <div className="ip-content">
      {backTo && <InvestmentLink to={backTo} back className="ip-back"><ArrowLeft size={16} />{backTo === '/invest' ? 'All investments' : 'Back'}</InvestmentLink>}
      <div className="ip-heading"><p className="ip-eyebrow">{eyebrow}</p><h1>{title}</h1><p>{description}</p></div>
      {children}
      <p className="ip-disclosure"><Info size={16} aria-hidden="true" /><span>{DEMO_DISCLOSURE}</span></p>
    </div>
  </PageLayout></div>;
}
export function InvestmentHero({ title, text, image, children }: { title: string; text: string; image: string; children?: ReactNode }) {
  return <Reveal className="ip-hero"><LoadingImage src={image} alt="" fetchPriority="high" /><div><p className="ip-eyebrow">YOUR FUTURE, THOUGHTFULLY</p><h2>{title}</h2><p>{text}</p>{children}</div></Reveal>;
}
export function InvestmentButton({ children }: { children: ReactNode }) { return <button type="submit" className="ip-primary">{children}<ArrowRight size={18} aria-hidden="true" /></button>; }
export function ChoiceGroup<T extends string | number>({ label, choices, value, onChange }: { label: string; choices: { value: T; label: string; hint?: string }[]; value: T; onChange: (value: T) => void }) {
  const id = useId();
  return <div className="ip-choice-field"><p className="ip-label" id={id}>{label}</p><div className={`ip-choices ${choices.some(choice => choice.hint) ? 'ip-plan-choices' : ''}`} role="group" aria-labelledby={id}>{choices.map(choice => <button type="button" key={choice.value} aria-pressed={value === choice.value} onClick={() => onChange(choice.value)}>
    {value === choice.value && <SharedTabIndicator group={id} />}<span>{choice.label}{choice.hint && <small>{choice.hint}</small>}</span>
  </button>)}</div></div>;
}
export function InvestmentInput({ label, value, onChange, error, hint, units = false, inputRef }: { label: string; value: string; onChange: (value: string) => void; error: string | null; hint: string; units?: boolean; inputRef?: Ref<HTMLInputElement> }) {
  const id = useId();
  return <div className="ip-input-field"><label htmlFor={id}>{label}</label><div className="ip-input-wrap">{!units && <span aria-hidden="true">₹</span>}<input ref={inputRef} id={id} value={value} onChange={event => onChange(event.target.value)} inputMode={units ? 'numeric' : 'decimal'} maxLength={32} autoComplete="off" aria-invalid={!!error} aria-describedby={`${id}-hint ${error ? `${id}-error` : ''}`} /></div>
    <small id={`${id}-hint`}>{hint}</small>{error && <p className="ip-error" id={`${id}-error`} role="alert">{error}</p>}
  </div>;
}
export function InvestmentValue({ value, money = true, digits = 4 }: { value: number; money?: boolean; digits?: number }) {
  const { config, reduced } = useMotionSettings();
  const number = useMotionValue(value);
  const display = useTransform(number, current => money ? investmentMoney(current) : current.toFixed(digits));
  useEffect(() => {
    const animation = animate(number, value, { duration: reduced ? 0 : Math.min(.35, Math.max(.2, config.component)), ease: config.ease });
    return () => animation.stop();
  }, [number, value, reduced, config.component, config.ease]);
  return <><span className="sr-only">{money ? investmentMoney(value) : value.toFixed(digits)}</span><m.span aria-hidden="true">{display}</m.span></>;
}
export function SummaryRows({ rows }: { rows: { label: string; value: ReactNode }[] }) {
  return <dl className="ip-summary">{rows.map(row => <div key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}</dl>;
}
export function ProductEducation({ benefits, steps, note, children }: { benefits: string[]; steps: string[]; note: string; children?: ReactNode }) {
  return <div className="ip-education"><Reveal className="ip-panel"><p className="ip-eyebrow">THOUGHTFULLY DESIGNED</p><h2>A little more clarity</h2><ul className="ip-benefits">{benefits.map(item => <li key={item}><Check size={17} aria-hidden="true" />{item}</li>)}</ul></Reveal>
    <Reveal className="ip-panel"><h2>How it works</h2><ol className="ip-steps">{steps.map((item, index) => <li key={item}><span aria-hidden="true">0{index + 1}</span>{item}</li>)}</ol></Reveal>
    <Reveal className="ip-panel ip-information"><ShieldCheck size={24} aria-hidden="true" /><div><h2>Before you begin</h2><p>{note}</p>{children}</div></Reveal>
  </div>;
}
export function MissingInvestment({ backTo = '/invest', message = 'This demo product could not be found.' }: { backTo?: string; message?: string }) {
  return <InvestmentPage title="Let’s find your next step" eyebrow="INVESTMENTS" description={message} backTo={backTo}><div className="ip-panel ip-empty"><InvestmentLink className="ip-primary" to={backTo}>Explore investments<ArrowRight size={18} /></InvestmentLink></div></InvestmentPage>;
}
