import { COIN_DESIGNS, COIN_FONTS, COIN_SYMBOLS } from '../../data/coinDesignData';
import { getOccasion } from '../../data/occasionData';
import type { PersonalizedCoinConfig } from '../../data/coinData';
export function CoinConfigurationDetails({ config }: { config: PersonalizedCoinConfig }) {
  return <dl className="craft-config-details"><div><dt>Occasion</dt><dd>{getOccasion(config.occasion).label}</dd></div><div><dt>Weight &amp; purity</dt><dd>{config.weight} g · {config.purity}</dd></div>{(['front', 'back'] as const).map(side => <div className="craft-face-details" key={side}><dt>{side === 'front' ? 'Front' : 'Back'} engraving</dt><dd>{config[side].message.trim() || 'Artwork only'}<small>{COIN_DESIGNS.find(item => item.id === config[side].design)?.label} · {COIN_FONTS.find(item => item.id === config[side].font)?.label} · {COIN_SYMBOLS.find(item => item.id === config[side].symbol)?.label}</small></dd></div>)}<div><dt>Presentation</dt><dd>{config.gift ? 'A gift for someone special' : 'Personal keepsake'}</dd></div></dl>;
}
