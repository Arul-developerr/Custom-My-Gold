import { useId } from 'react';
import { AnimatePresence, m } from 'framer-motion';
import { useMotionSettings } from '../motion/useMotionSettings';

interface PricePoint {
  date: string;
  price: number;
}

interface PriceChartProps {
  data: PricePoint[];
  height?: number;
  showAxis?: boolean;
  color?: string;
}

export function PriceChart({ data, height = 90, showAxis = false, color = "#123626" }: PriceChartProps) {
  const id = useId().replace(/:/g, '');
  const { config, reduced } = useMotionSettings();
  if (data.length === 0) return null;
  const width = 300;
  const prices = data.map((d) => d.price);
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const range = max - min || 1;
  const padding = 6;

  const points = data.map((d, i) => {
    const x = (i / Math.max(data.length - 1, 1)) * (width - padding * 2) + padding;
    const y = height - padding - ((d.price - min) / range) * (height - padding * 2);
    return { x, y };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
    .join(" ");

  const areaPath = `${linePath} L ${points[points.length - 1].x} ${height} L ${points[0].x} ${height} Z`;

  const gradientId = `chart-gradient-${id}`;
  const trendKey = data.map(point => `${point.date}:${point.price}`).join('|');

  return (
    <div data-motion-managed>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full" preserveAspectRatio="none" style={{ height }} role="img" aria-label="Illustrative price trend">
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.25" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <AnimatePresence initial={!reduced}><m.g key={trendKey} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : config.micro, ease: config.ease }}>
        <path d={areaPath} fill={`url(#${gradientId})`} />
        <m.path d={linePath} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" initial={reduced ? false : { pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduced ? 0 : config.component, ease: config.ease }} />
        <circle cx={points[points.length - 1].x} cy={points[points.length - 1].y} r="3.5" fill={color} />
        </m.g></AnimatePresence>
      </svg>
      {showAxis && (
        <div className="mt-1 flex justify-between text-[11px] text-muted-400">
          {data
            .filter((_, i) => i % Math.ceil(data.length / 6) === 0 || i === data.length - 1)
            .map((d, i) => (
              <span key={i}>{d.date}</span>
            ))}
        </div>
      )}
    </div>
  );
}
