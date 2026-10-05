import { LoadingImage } from '../components/loading/LoadingImage';
import { ArrowRight } from 'lucide-react';
import { InvestmentPage, InvestmentLink } from '../components/invest/InvestmentPage';
import { Reveal } from '../components/motion/Reveal';
import { INVESTMENT_PRODUCTS } from '../data/investmentProducts';
import { useApp } from '../context/AppContext';
import { summarizeInvestment } from '../utils/investments';

export function Invest() {
  const { investments } = useApp();
  return <InvestmentPage title="Your future starts here." eyebrow="INVEST, WITH INTENTION" description="Five ways to explore wealth. Choose the journey that feels right for you." backTo={null}>
    <div className="ip-product-grid">{INVESTMENT_PRODUCTS.map((product, index) => <Reveal as="div" key={product.id} className={`ip-product-card ${index === 0 ? 'ip-featured-product' : ''}`}><InvestmentLink to={product.to}>
      <LoadingImage src={product.image} alt="" loading={index ? 'lazy' : 'eager'} /><div><p className="ip-eyebrow">{product.caption}</p><h2>{product.title}</h2><p>{product.description}</p><span className="ip-card-link">Explore <ArrowRight size={17} aria-hidden="true" /></span></div>
    </InvestmentLink></Reveal>)}</div>
    <div className="ip-gateway-note"><p className="ip-eyebrow">A CLEAR START</p><h2>One product. Your own pace.</h2><p>Open a dedicated experience to explore amounts, time horizons and risk. The SIP, mutual fund, ETF and FD journeys are interactive demos.</p></div>
    {!!investments.confirmations.length && <section className="ip-panel"><p className="ip-eyebrow">SAVED ON THIS DEVICE</p><h2>Your demo confirmations</h2><ul className="ip-history">{investments.confirmations.slice(0, 5).map(record => <li key={record.id}><span>{summarizeInvestment(record.selection).title}</span><small>Demo saved · {new Date(record.confirmedAt).toLocaleDateString('en-IN')}</small></li>)}</ul></section>}
  </InvestmentPage>;
}
