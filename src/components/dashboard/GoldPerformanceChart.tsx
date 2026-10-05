import { useId, useMemo, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { useMotionSettings } from "../motion/useMotionSettings";
import { SharedTabIndicator } from "../motion/SharedTabIndicator";
import {
  PERFORMANCE_PERIODS,
  performancePoints,
} from "../../data/dashboardData";
import type { PerformancePeriod } from "../../types/dashboard";
import { useDashboardData } from "../../hooks/useDashboardData";

export function GoldPerformanceChart({
  value,
  compact = false,
}: {
  value: number;
  compact?: boolean;
}) {
  const [period, setPeriod] = useState<PerformancePeriod>("1M");
  const { config, reduced } = useMotionSettings();
  const id = useId().replace(/:/g, "");
  const { portfolioMoney } = useDashboardData();
  const points = useMemo(
    () => performancePoints(value, period),
    [value, period],
  );
  const min = Math.min(...points.map((point) => point.value)) * 0.995;
  const max = Math.max(...points.map((point) => point.value)) * 1.005;
  const coords = points.map(
    (point, index) =>
      `${10 + (index / (points.length - 1)) * 620},${145 - ((point.value - min) / (max - min || 1)) * 125}`,
  );
  const path = `M ${coords.join(" L ")}`;
  const change = points.at(-1)!.value - points[0].value;
  const percent = points[0].value > 0 ? (change / points[0].value) * 100 : 0;
  return (
    <div className={`dash-chart ${compact ? "is-compact" : ""}`}>
      <div className="dash-chart-heading">
        <div>
          <p className="dash-eyebrow">GOLD PERFORMANCE</p>
          <strong>
            +{percent.toFixed(2)}% <small>illustrative · {period}</small>
          </strong>
        </div>
        <span>
          {portfolioMoney(change)}
          <small>Period change</small>
        </span>
      </div>
      <div
        className="dash-periods"
        role="group"
        aria-label="Performance period"
      >
        {PERFORMANCE_PERIODS.map((item) => (
          <button
            key={item}
            aria-pressed={period === item}
            onClick={() => setPeriod(item)}
          >
            {period === item && <SharedTabIndicator group={id} />}
            <span>{item}</span>
          </button>
        ))}
      </div>
      <figure>
        <svg
          viewBox="0 0 640 170"
          role="img"
          aria-label={`${period} illustrative portfolio trend, ${percent.toFixed(2)} percent change`}
        >
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
              <stop
                offset="0%"
                stopColor="var(--color-brand-primary)"
                stopOpacity=".12"
              />
              <stop
                offset="100%"
                stopColor="var(--color-brand-primary)"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>
          {[35, 90, 145].map((y) => (
            <line
              key={y}
              x1="10"
              y1={y}
              x2="630"
              y2={y}
              stroke="var(--color-brand-border)"
              strokeDasharray="3 5"
            />
          ))}
          <AnimatePresence initial={!reduced}>
          <m.g key={period} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : config.micro, ease: config.ease }}>
          <path d={`${path} L 630,165 L 10,165 Z`} fill={`url(#${id})`} />
          <m.path
            d={path}
            fill="none"
            stroke="var(--color-brand-primary)"
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={reduced ? false : { pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: reduced ? 0 : config.chart, ease: config.ease }}
          />
          </m.g>
          </AnimatePresence>
        </svg>
        <div className="dash-chart-axis">
          <span>Period opening</span>
          <span>Current demo value</span>
        </div>
        <figcaption>
          Illustrative trend, not recorded market history.
        </figcaption>
      </figure>
      {!compact && (
        <details className="dash-chart-data">
          <summary>View chart data</summary>
          <dl>
            {points.map((point) => (
              <div key={point.label}>
                <dt>{point.label}</dt>
                <dd>{portfolioMoney(point.value)}</dd>
              </div>
            ))}
          </dl>
        </details>
      )}
    </div>
  );
}
