import type { useCoinCustomization } from '../../hooks/useCoinCustomization';
import { BirthdayCoinDesigner } from './occasion-designs/BirthdayCoinDesigner';
import { AnniversaryCoinDesigner } from './occasion-designs/AnniversaryCoinDesigner';
import { FestiveCoinDesigner } from './occasion-designs/FestiveCoinDesigner';
import { WeddingCoinDesigner } from './occasion-designs/WeddingCoinDesigner';
import { CorporateCoinDesigner } from './occasion-designs/CorporateCoinDesigner';
import { Swap } from '../motion/Swap';
const DESIGNERS = { birthday: BirthdayCoinDesigner, anniversary: AnniversaryCoinDesigner, festive: FestiveCoinDesigner, wedding: WeddingCoinDesigner, corporate: CorporateCoinDesigner };
export function DesignYourCoin({ engine }: { engine: ReturnType<typeof useCoinCustomization> }) {
  const Designer = DESIGNERS[engine.draft.occasion];
  return <section className="craft-section" id="coin-designer" aria-labelledby="design-heading"><div className="craft-heading-row"><div><h2 id="design-heading">Design Your Coin</h2><p>Add your personal touch to make it truly yours.</p></div></div>
    <div id="occasion-designer" role="tabpanel" aria-labelledby={`occasion-${engine.draft.occasion}`}><Swap stateKey={engine.draft.occasion}><Designer engine={engine} /></Swap></div>
  </section>;
}
