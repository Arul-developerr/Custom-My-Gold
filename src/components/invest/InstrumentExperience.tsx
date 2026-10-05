import { useRef, useState, type FormEvent } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { ChoiceGroup, InvestmentButton, InvestmentInput, InvestmentLink, InvestmentPage, InvestmentValue, MissingInvestment, ProductEducation, SummaryRows } from './InvestmentPage';
import { Reveal } from '../motion/Reveal';
import { PriceChart } from '../charts/PriceChart';
import { DEMO_ETFS, DEMO_FUNDS, ETF_UNIT_PRESETS, FUND_AMOUNTS, INSTRUMENT_CHART_RANGES, getInstrument } from '../../data/investmentProducts';
import { getInvestmentChart } from '../../data/investmentData';
import { useApp } from '../../context/AppContext';
import { useMotionNavigate } from '../../hooks/useMotionNavigate';
import { investmentMoney, selectionError, summarizeInvestment } from '../../utils/investments';

type InstrumentKind = 'mutual-fund' | 'etf';
const productPath = (kind: InstrumentKind) => `/invest/${kind === 'etf' ? 'etf' : 'mutual-funds'}`;
const productTitle = (kind: InstrumentKind) => kind === 'etf' ? 'ETF' : 'Mutual Funds';

export function InstrumentDiscovery({ kind }: { kind: InstrumentKind }) {
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('name');
  const dataset = kind === 'etf' ? DEMO_ETFS : DEMO_FUNDS;
  const visible = dataset.filter(item => (category === 'All' || item.category === category) && `${item.name} ${item.symbol ?? ''}`.toLowerCase().includes(search.trim().toLowerCase())).sort((a, b) => sort === 'return' ? b.return1Y - a.return1Y : a.name.localeCompare(b.name));
  return <InvestmentPage title={productTitle(kind)} eyebrow="A BROADER VIEW" description={kind === 'etf' ? 'Explore fictional exchange-traded fund experiences, one unit at a time.' : 'Discover fictional funds across equity, debt and hybrid styles.'}>
    <div className="ip-discovery-banner"><span className="ip-demo-badge">FICTIONAL DEMO CATALOG</span><h2>Explore with clarity.</h2><p>All names, prices, AUM and performance figures below are invented examples. There is no market feed or provider connection.</p></div>
    <div className="ip-panel ip-filters"><ChoiceGroup label="Filter by category" choices={(kind === 'etf' ? ['All', 'Gold', 'Equity', 'Debt'] : ['All', 'Equity', 'Debt', 'Hybrid']).map(value => ({ value, label: value }))} value={category} onChange={setCategory} />
      <div className="ip-search-row"><label className="ip-search"><Search size={17} aria-hidden="true" /><span className="sr-only">Search {productTitle(kind)}</span><input placeholder={kind === 'etf' ? 'Search name or symbol' : 'Search fund name'} value={search} onChange={event => setSearch(event.target.value)} /></label>
        <label className="ip-sort">Sort by<select aria-label="Sort by" value={sort} onChange={event => setSort(event.target.value)}><option value="name">Name</option><option value="return">Demo 1Y return</option></select></label></div>
    </div>
    <p className="ip-result-count" role="status">{visible.length} demo {kind === 'etf' ? 'ETF' : 'fund'}{visible.length === 1 ? '' : 's'}</p>
    <div className="ip-instrument-grid">{visible.map(item => <Reveal as="div" className="ip-instrument-card" key={item.id}><InvestmentLink to={`${productPath(kind)}/${item.id}`}>
      <div className="ip-card-top"><span className="ip-category">{item.category}</span><span className="ip-risk">{item.risk} risk</span></div><h2>{item.name}</h2>{item.symbol && <p className="ip-symbol">{item.symbol}</p>}
      <SummaryRows rows={[
        { label: kind === 'etf' ? 'Static unit price' : 'Static NAV', value: investmentMoney(item.price) },
        { label: 'Demo 1Y return', value: `${item.return1Y}%` },
        { label: kind === 'etf' ? 'Demo daily change' : 'Demo AUM', value: kind === 'etf' ? `${item.change! > 0 ? '+' : ''}${item.change}%` : item.aum },
      ]} /><span className="ip-card-link">View details<ArrowRight size={17} aria-hidden="true" /></span>
    </InvestmentLink></Reveal>)}</div>
    {!visible.length && <div className="ip-panel ip-empty"><h2>No matches yet.</h2><p>Try another name or category.</p><button className="ip-secondary" onClick={() => { setSearch(''); setCategory('All'); }}>Clear filters</button></div>}
    <ProductEducation benefits={['Compare product categories and risk labels', 'View details before choosing an amount', 'Save a review without executing a trade']} steps={['Explore the fictional catalog', 'Read a product’s overview and risk', kind === 'etf' ? 'Choose whole units' : 'Enter a one-time amount', 'Review and confirm the demo']} note={kind === 'etf' ? 'Real ETFs may involve market risk, trading spreads, liquidity constraints and brokerage charges. The demo does not model these costs or place exchange orders.' : 'Mutual fund values can fall as well as rise. These risk labels and returns belong to fictional fixtures, not approved provider documents. Read actual scheme documents before any real investment.'} />
  </InvestmentPage>;
}

export function InstrumentDetail({ kind }: { kind: InstrumentKind }) {
  const { fundId, etfId } = useParams();
  const instrument = getInstrument(kind, (kind === 'etf' ? etfId : fundId) ?? '');
  const [range, setRange] = useState('1Y');
  if (!instrument) return <MissingInvestment backTo={productPath(kind)} />;
  return <InvestmentPage title={instrument.name} eyebrow={`${productTitle(kind)} · FICTIONAL PRODUCT`} description={instrument.overview} backTo={productPath(kind)}>
    <div className="ip-workspace"><Reveal className="ip-panel ip-performance"><div className="ip-card-top"><span className="ip-category">{instrument.category}</span><span className="ip-risk">{instrument.risk} risk</span></div><h2>Illustrative performance</h2>
      <p className="ip-performance-value">{instrument.return1Y}%<span>Invented 1Y return</span></p>
      <ChoiceGroup label="Illustrative chart period" choices={INSTRUMENT_CHART_RANGES.map(value => ({ value, label: value }))} value={range} onChange={setRange} />
      <PriceChart height={170} data={getInvestmentChart(instrument.price, range)} color="var(--color-brand-positive)" /><p className="ip-small">Illustrative curve only. Static fixtures, not recorded market history or a forecast.</p>
    </Reveal><Reveal className="ip-panel"><p className="ip-eyebrow">KNOW YOUR DEMO PRODUCT</p><h2>At a glance</h2><SummaryRows rows={[
      ...(instrument.symbol ? [{ label: 'Demo symbol', value: instrument.symbol }] : []),
      { label: kind === 'etf' ? 'Static unit price' : 'Static NAV', value: investmentMoney(instrument.price) },
      { label: 'Risk level', value: instrument.risk }, { label: 'Minimum', value: kind === 'etf' ? '1 whole unit' : investmentMoney(instrument.minimum) },
      ...(instrument.aum ? [{ label: 'Demo AUM', value: instrument.aum }] : [{ label: 'Demo daily change', value: `${instrument.change! > 0 ? '+' : ''}${instrument.change}%` }]),
    ]} /><InvestmentLink className="ip-primary" to={`${productPath(kind)}/${instrument.id}/invest`}>Invest in demo<ArrowRight size={18} /></InvestmentLink><p className="ip-small">No money will move. Fees and taxes are not modeled.</p></Reveal></div>
    {instrument.holdings && <Reveal className="ip-panel"><h2>Illustrative holdings</h2><ul className="ip-benefits">{instrument.holdings.map(holding => <li key={holding}>{holding}</li>)}</ul></Reveal>}
    <ProductEducation benefits={['Read the overview and minimum first', 'Keep the risk level in view', 'See the amount or units before confirming']} steps={['Read product details', kind === 'etf' ? 'Choose your number of units' : 'Choose an investment amount', 'Check the estimate and assumptions', 'Save a demo confirmation']} note={`${instrument.risk} risk in this fictional example. Capital and returns are not guaranteed. All performance is invented. No real scheme, brokerage account or exchange listing is represented.`} />
  </InvestmentPage>;
}

export function InstrumentInvestment({ kind }: { kind: InstrumentKind }) {
  const { fundId, etfId } = useParams();
  const instrument = getInstrument(kind, (kind === 'etf' ? etfId : fundId) ?? '');
  const { investments, updateInvestments, beginInvestmentReview } = useApp();
  const navigate = useMotionNavigate();
  const input = useRef<HTMLInputElement>(null);
  const [attempted, setAttempted] = useState(false);
  if (!instrument) return <MissingInvestment backTo={productPath(kind)} />;
  const path = `${productPath(kind)}/${instrument.id}`;
  const value = kind === 'etf' ? investments.etfUnits[instrument.id] ?? '1' : investments.fundAmounts[instrument.id] ?? String(Math.max(1000, instrument.minimum));
  const selection = kind === 'etf' ? { kind, instrumentId: instrument.id, units: value } as const : { kind, instrumentId: instrument.id, amount: value } as const;
  const error = selectionError(selection);
  const summary = error ? null : summarizeInvestment(selection);
  const update = (next: string) => updateInvestments(current => kind === 'etf' ? { ...current, etfUnits: { ...current.etfUnits, [instrument.id]: next } } : { ...current, fundAmounts: { ...current.fundAmounts, [instrument.id]: next } });
  function submit(event: FormEvent) { event.preventDefault(); setAttempted(true); if (error) { input.current?.focus(); return; } beginInvestmentReview(selection); navigate(`${path}/review`, undefined, 'primary'); }
  return <InvestmentPage title={instrument.name} eyebrow="YOUR DEMO INVESTMENT" description="Choose an amount, then review every detail. No investment will be executed." backTo={path}>
    <div className="ip-workspace"><Reveal className="ip-panel"><span className="ip-category">{instrument.category}</span><h2>A clear view, before you begin.</h2><p>{instrument.overview}</p><SummaryRows rows={[{ label: 'Risk', value: instrument.risk }, { label: kind === 'etf' ? 'Static unit price' : 'Static NAV', value: investmentMoney(instrument.price) }]} /><p className="ip-small">Fictional product. Fees, taxes and execution charges are excluded.</p></Reveal>
      <form className="ip-panel ip-calculator" onSubmit={submit} noValidate><h2>{kind === 'etf' ? 'Choose your units' : 'Choose your amount'}</h2>
        <InvestmentInput inputRef={input} label={kind === 'etf' ? 'Number of units' : 'Investment amount'} units={kind === 'etf'} value={value} onChange={update} error={attempted || value !== '' ? error : null} hint={kind === 'etf' ? 'Whole units only. Minimum 1 unit.' : `Minimum demo investment: ${investmentMoney(instrument.minimum)}.`} />
        <ChoiceGroup label={kind === 'etf' ? 'Quick select units' : 'Quick select amount'} choices={(kind === 'etf' ? ETF_UNIT_PRESETS : FUND_AMOUNTS).filter(amount => amount >= instrument.minimum).map(amount => ({ value: String(amount), label: kind === 'etf' ? `${amount} units` : investmentMoney(amount) }))} value={value} onChange={update} />
        <div className="ip-calculation" aria-live="polite" aria-atomic="true">{summary ? <SummaryRows rows={[
          { label: 'Demo investment amount', value: <InvestmentValue value={summary.amount} /> },
          { label: kind === 'etf' ? 'Units' : 'Estimated units', value: <InvestmentValue value={kind === 'etf' ? Number(value) : Number(value) / instrument.price} money={false} digits={kind === 'etf' ? 0 : 4} /> },
        ]} /> : <p>Enter a valid {kind === 'etf' ? 'quantity' : 'amount'} to see the estimate.</p>}</div>
        <InvestmentButton>Review investment</InvestmentButton>
      </form></div>
    <ProductEducation benefits={['Check the static price before reviewing', 'See a transparent estimate', 'No funds are debited']} steps={['Choose an amount or units', 'Review the risk and estimate', 'Confirm the frontend demo', 'Return to explore investments']} note="This demo does not purchase or allot units. Real execution would require provider integration, identity verification, pricing, fee disclosures and settlement." />
  </InvestmentPage>;
}
