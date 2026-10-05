import type { CSSProperties, ReactNode } from 'react';
import './skeleton.css';

type Props = { width?: CSSProperties['width']; height?: CSSProperties['height']; radius?: CSSProperties['borderRadius']; className?: string; style?: CSSProperties };
/** Decorative only. Announce loading once at the region, never at each block. */
export function Skeleton({ width = '100%', height = 16, radius = 6, className = '', style }: Props) {
  return <span aria-hidden="true" className={`skeleton ${className}`} style={{ width, height, borderRadius: radius, ...style }} />;
}
export function SkeletonText({ lines = 2, width = '100%' }: { lines?: number; width?: CSSProperties['width'] }) {
  return <div className="skeleton-text" aria-hidden="true" style={{ width }}>{Array.from({ length: lines }, (_, i) => <Skeleton key={i} width={i === lines - 1 ? '72%' : '100%'} height={12} />)}</div>;
}
export function SkeletonCircle({ size = 40 }: { size?: CSSProperties['width'] }) { return <Skeleton width={size} height={size} radius="50%" />; }
export function SkeletonImage({ aspectRatio = '16 / 9', height, className = '' }: { aspectRatio?: CSSProperties['aspectRatio']; height?: CSSProperties['height']; className?: string }) {
  return <Skeleton className={className} radius={16} style={{ aspectRatio, height }} />;
}
export function SkeletonCard({ children, dark = false, className = '', style }: { children: ReactNode; dark?: boolean; className?: string; style?: CSSProperties }) {
  return <div aria-hidden="true" className={`skeleton-card ${dark ? 'skeleton-dark' : ''} ${className}`} style={style}>{children}</div>;
}
export function SkeletonButton() { return <Skeleton height={48} radius={999} />; }
export function SkeletonList({ count = 5, orders = false }: { count?: number; orders?: boolean }) {
  return <div className="skeleton-list" aria-hidden="true">{Array.from({ length: count }, (_, i) => <div key={i} className={`skeleton-row ${orders ? 'skeleton-order-row' : ''}`}>
    {orders ? <Skeleton width={64} height={64} radius={12} /> : <SkeletonCircle />}
    <div className="skeleton-row-copy"><Skeleton width="65%" /><SkeletonText lines={orders ? 3 : 2} /></div><div className="skeleton-row-value"><Skeleton width={64} /><Skeleton width={48} height={10} /></div>
  </div>)}</div>;
}
