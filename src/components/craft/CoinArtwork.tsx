import { Cake, Circle, Crown, Flower2, Heart, Infinity as InfinityIcon, Leaf, Sparkles, Sprout, Star, Trees } from 'lucide-react';
import type { CoinDesignId, CoinSymbol } from '../../data/coinData';
export function CoinArtwork({ name, size = 22 }: { name: CoinDesignId | CoinSymbol; size?: number }) {
  const props = { size, strokeWidth: 1.35, 'aria-hidden': true as const };
  switch (name) {
    case 'tree-of-life': return <Trees {...props} />;
    case 'lotus': case 'traditional': return <Sprout {...props} />;
    case 'floral': return <Flower2 {...props} />;
    case 'heart': return <Heart {...props} />;
    case 'infinity': return <InfinityIcon {...props} />;
    case 'rings': return <span className="craft-rings"><Circle {...props} /><Circle {...props} /></span>;
    case 'crown': return <Crown {...props} />;
    case 'star': return <Star {...props} />;
    case 'celebration': return <Cake {...props} />;
    case 'initials': return <span className="craft-initials" aria-hidden="true">A</span>;
    case 'elegant-border': return <Sparkles {...props} />;
    case 'laurel': return <Leaf {...props} />;
    default: return <span aria-hidden="true">—</span>;
  }
}
