import { useRef, useState, type FormEvent } from 'react';
import { useApp } from '../context/AppContext';
import { useMotionNavigate } from '../hooks/useMotionNavigate';
import { ChoiceGroup, InvestmentButton, InvestmentHero, InvestmentInput, InvestmentPage, InvestmentValue, ProductEducation, SummaryRows } from '../components/invest/InvestmentPage';
import { SIP_AMOUNTS, SIP_FREQUENCIES, SIP_TENURES } from '../data/investmentProducts';
import { calculateSIP, investmentMoney, selectionError, tenureLabel } from '../utils/investments';

export function GoldSIP() {
  const { investments, updateInvestments, beginInvestmentReview } = useApp();
  const navigate = useMotionNavigate();
  const [attempted, setAttempted] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const draft = investments.sip;
  const frequency = SIP_FREQUENCIES.find(item => item.id === draft.frequency)!;
  const selection = { kind: 'sip' as const, ...draft };
  const error = selectionError(selection);
  const result = error ? null : calculateSIP(draft);
  const update = (patch: Partial<typeof draft>) => updateInvestments(current => ({ ...current, sip: { ...current.sip, ...patch } }));
  function submit(event: FormEvent) { event.preventDefault(); setAttempted(true); if (error) { input.current?.focus(); return; } beginInvestmentReview(selection); navigate('/invest/sip/review', undefined, 'primary'); }
  return <InvestmentPage title="Gold SIP" eyebrow="A LITTLE, REGULARLY" description="Give tomorrow a little gold today. Explore a plan at your own pace.">
    <div className="ip-workspace"><InvestmentHero image="/home/home-savings-growth.jpg" title="Small savings. A meaningful future." text="Explore daily, weekly or monthly contributions, with a clear view of what you could set aside." />
      <form className="ip-panel ip-calculator" onSubmit={submit} noValidate><p className="ip-eyebrow">DESIGN YOUR DEMO PLAN</p><h2>Make it a habit</h2>
        <ChoiceGroup label="Contribution frequency" choices={SIP_FREQUENCIES.map(item => ({ value: item.id, label: item.label, hint: `From ${investmentMoney(item.minimum)}/${item.unit}` }))} value={draft.frequency} onChange={value => update({ frequency: value })} />
        <InvestmentInput inputRef={input} label={`Amount per ${frequency.unit}`} value={draft.amount} onChange={amount => update({ amount })} error={attempted || draft.amount !== '' ? error : null} hint={`Minimum ${investmentMoney(frequency.minimum)} per ${frequency.unit}.`} />
        <ChoiceGroup label="Quick select amount" choices={SIP_AMOUNTS.map(value => ({ value: String(value), label: investmentMoney(value) }))} value={draft.amount} onChange={amount => update({ amount })} />
        <ChoiceGroup label="Plan tenure" choices={SIP_TENURES.map(value => ({ value, label: tenureLabel(value) }))} value={draft.months} onChange={months => update({ months })} />
        <div className="ip-calculation" aria-live="polite" aria-atomic="true">{result ? <><p className="ip-eyebrow">YOUR ILLUSTRATION</p><SummaryRows rows={[
          { label: 'Total contributions', value: <InvestmentValue value={result.total} /> }, { label: 'Estimated gold', value: <><InvestmentValue value={result.grams} money={false} /> g</> },
          { label: 'Installments', value: result.installments }, { label: 'Static gold reference', value: `${investmentMoney(result.rate)}/g` },
        ]} /></> : <p>Enter a valid contribution to see your illustration.</p>}</div>
        <p className="ip-small">Illustration uses 30 days per month or 52 weeks per year, rounded up. Constant gold price; taxes and charges excluded.</p><InvestmentButton>Start Gold SIP</InvestmentButton><p className="ip-small">Review only. No mandate or automatic purchase is set up.</p>
      </form></div>
    <ProductEducation benefits={['Choose a contribution rhythm that suits you', 'See total contributions before reviewing', 'Keep your demo configuration on this device']} steps={['Choose Plan — select your frequency', 'Set Amount — choose a contribution and tenure', 'Auto Invest — future integration, demo only', 'Track Growth — explore illustrative totals, not promised returns']} note="Gold prices can move in either direction. Estimated grams use today’s static reference quote throughout the illustration. No growth or return is promised; automatic investing is a future integration." />
  </InvestmentPage>;
}
