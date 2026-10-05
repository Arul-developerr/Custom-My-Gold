import { LoadingImage } from '../loading/LoadingImage';
import { useMotionNavigate } from "../../hooks/useMotionNavigate";
import { ArrowRight } from "lucide-react";

import { INVESTMENT_OPTIONS } from "../../data/investmentData";

export function InvestmentOptions() {
  const navigate = useMotionNavigate();

  return (
    <section className="invest-options" aria-labelledby="investment-options-heading">
      <p className="invest-eyebrow">EXPLORE INVESTMENT OPTIONS</p>
      <div className="invest-section-heading"><h2 id="investment-options-heading">More Ways to Grow Your Wealth</h2><button onClick={() => navigate('/invest', undefined, 'primary')}>See all <ArrowRight size={16} /></button></div>
      <p className="invest-muted">Diversify your investments beyond physical gold.</p>
      <div className="invest-options-grid">
        {INVESTMENT_OPTIONS.map(option => <button key={option.id} onClick={() => navigate(option.to, undefined, 'primary')} className="invest-option-card">
          <LoadingImage src={option.image} alt="" loading="lazy" />
          <div><h3>{option.title}</h3><p>{option.description}</p><span aria-hidden="true"><ArrowRight size={15} /></span></div>
        </button>)}
      </div>
    </section>
  );
}
