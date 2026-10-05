import { useRef, useState, type FormEvent } from 'react';
import { useApp } from '../context/AppContext';
import { useMotionNavigate } from '../hooks/useMotionNavigate';
import { ChoiceGroup, InvestmentButton, InvestmentHero, InvestmentInput, InvestmentPage, InvestmentValue, ProductEducation, SummaryRows } from '../components/invest/InvestmentPage';
import { FD_AMOUNTS, FD_DEMO_RATE, FD_MINIMUM, FD_TENURES } from '../data/investmentProducts';
import { calculateFD, investmentMoney, selectionError, tenureLabel } from '../utils/investments';

export function FixedDeposit() {
  const { investments, updateInvestments, beginInvestmentReview } = useApp();
  const navigate = useMotionNavigate();
  const [attempted, setAttempted] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const draft = investments.fd, selection = { kind: 'fd' as const, ...draft };
  const error = selectionError(selection), result = error ? null : calculateFD(draft);
  const update = (patch: Partial<typeof draft>) => updateInvestments(current => ({ ...current, fd: { ...current.fd, ...patch } }));
  function submit(event: FormEvent) { event.preventDefault(); setAttempted(true); if (error) { input.current?.focus(); return; } beginInvestmentReview(selection); navigate('/invest/fd/review', undefined, 'primary'); }
  return <InvestmentPage title="Fixed Deposit" eyebrow="MAKE ROOM FOR TOMORROW" description="Explore how an amount and time horizon shape a deposit illustration.">
    <div className="ip-workspace"><InvestmentHero image="/home/savings-jar.jpg" title="Time, thoughtfully considered." text="A clear illustration of principal, interest and maturity. Choose an amount and a tenure to begin." />
      <form className="ip-panel ip-calculator" onSubmit={submit} noValidate><p className="ip-eyebrow">DEMO DEPOSIT CALCULATOR</p><h2>Plan a little further</h2>
        <InvestmentInput inputRef={input} label="Deposit amount" value={draft.amount} onChange={amount => update({ amount })} error={attempted || draft.amount !== '' ? error : null} hint={`Frontend demo minimum: ${investmentMoney(FD_MINIMUM)}.`} />
        <ChoiceGroup label="Quick select deposit" choices={FD_AMOUNTS.map(value => ({ value: String(value), label: investmentMoney(value) }))} value={draft.amount} onChange={amount => update({ amount })} />
        <ChoiceGroup label="Deposit tenure" choices={FD_TENURES.map(value => ({ value, label: tenureLabel(value) }))} value={draft.months} onChange={months => update({ months })} />
        <div className="ip-calculation" aria-live="polite" aria-atomic="true">{result ? <><p className="ip-eyebrow">AT {FD_DEMO_RATE}% DEMO ANNUAL RATE</p><SummaryRows rows={[
          { label: 'Principal', value: <InvestmentValue value={result.principal} /> }, { label: 'Estimated interest', value: <InvestmentValue value={result.interest} /> },
          { label: 'Estimated maturity', value: <InvestmentValue value={result.maturity} /> },
        ]} /></> : <p>Enter a valid deposit amount to see your illustration.</p>}</div>
        <p className="ip-small">Simple interest = amount × {FD_DEMO_RATE}% × years. This static rate is an example, not a bank offer. Compounding and taxes are excluded.</p><InvestmentButton>Start FD</InvestmentButton>
      </form></div>
    <ProductEducation benefits={['Choose between six months and five years', 'Compare principal, interest and maturity', 'Review assumptions before confirming']} steps={['Enter your illustrative deposit', 'Choose a tenure', 'Review the simple-interest estimate', 'Save a demo confirmation']} note="No bank deposit is opened. A real product would require provider terms, eligibility, tax treatment, deposit protection information and early withdrawal rules. These are not modeled in this demo." />
  </InvestmentPage>;
}
