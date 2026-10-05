import { useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Check, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { InvestmentKind } from '../types/investments';
import { InvestmentLink, InvestmentPage, MissingInvestment, SummaryRows } from '../components/invest/InvestmentPage';
import { investmentMoney, summarizeInvestment } from '../utils/investments';
import { Reveal } from '../components/motion/Reveal';

export function InvestmentReview({ kind }: { kind: InvestmentKind }) {
  const { fundId, etfId } = useParams();
  const { investments, confirmDemoInvestment } = useApp();
  const [error, setError] = useState<string | null>(null);
  const busy = useRef(false);
  const review = investments.review;
  const base = kind === 'mutual-fund' ? `/invest/mutual-funds/${fundId}` : kind === 'etf' ? `/invest/etf/${etfId}` : `/invest/${kind}`;
  const editPath = kind === 'sip' || kind === 'fd' ? base : `${base}/invest`;
  if (!review || review.selection.kind !== kind || ('instrumentId' in review.selection && review.selection.instrumentId !== (kind === 'etf' ? etfId : fundId))) return <MissingInvestment backTo={kind === 'sip' || kind === 'fd' ? base : `/invest/${kind === 'etf' ? 'etf' : 'mutual-funds'}`} message="Start with a product configuration to create a review. No investment has been made." />;
  const summary = summarizeInvestment(review.selection);
  const confirmed = investments.confirmations.some(record => record.id === review.id);
  function confirm() {
    if (!review || busy.current || confirmed) return;
    busy.current = true;
    try { confirmDemoInvestment(review.id); } catch (issue) { setError(issue instanceof Error ? issue.message : 'Please configure your investment again.'); }
    finally { busy.current = false; }
  }
  return <InvestmentPage title={confirmed ? 'Your demo is saved.' : `Review ${summary.title}`} eyebrow={confirmed ? 'DEMO CONFIRMED' : 'DEMO / FRONTEND PREVIEW'} description={confirmed ? 'A thoughtful preview of your next step. No payment or investment was executed.' : 'Check the details and assumptions before saving this frontend demo.'} backTo={confirmed ? '/invest' : editPath}>
    <div className="ip-review-grid"><Reveal className="ip-panel ip-review-details"><h2>{summary.title}</h2><SummaryRows rows={summary.rows} /><div className="ip-assumptions"><p className="ip-eyebrow">ASSUMPTIONS</p><p>{summary.assumptions}</p></div><p className="ip-small">Demo reference: {review.id}</p></Reveal>
      <Reveal className="ip-panel ip-review-action">{confirmed && <div className="ip-success-mark" aria-hidden="true"><Check size={34} /></div>}<p className="ip-eyebrow">{confirmed ? 'SAVED ON THIS DEVICE' : 'DEMO AMOUNT'}</p><p className="ip-review-total">{investmentMoney(summary.amount)}</p><p>{kind === 'sip' ? 'Total illustrative contributions over your tenure.' : kind === 'fd' ? 'Illustrative principal.' : 'Illustrative investment amount.'}</p>
        <p className="ip-review-notice">This confirmation only saves your demo configuration. No wallet debit, gold credit, unit allotment, deposit or mandate is created.</p>
        {error && <p role="alert" className="ip-error">{error}</p>}
        {confirmed ? <><p className="ip-confirmed" role="status">Demo confirmation saved</p><InvestmentLink className="ip-primary" to="/invest">Explore investments<ArrowRight size={18} /></InvestmentLink><InvestmentLink className="ip-secondary" to={editPath}>Configure another demo</InvestmentLink></> : <><button className="ip-primary" onClick={confirm}>{kind === 'sip' ? 'Confirm SIP' : kind === 'fd' ? 'Confirm FD Demo' : 'Confirm Demo Investment'}<Check size={18} /></button><InvestmentLink className="ip-secondary" back to={editPath}>Edit configuration</InvestmentLink></>}
      </Reveal></div>
  </InvestmentPage>;
}
