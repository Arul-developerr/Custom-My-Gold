import { useState } from 'react';

/** The existing 240×240 SVG coin reserves its full scene while its raster base loads. */
export function LoadingCoinArtwork({ src }: { src: string }) {
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [attempt, setAttempt] = useState(0);
  const retry = () => { setStatus('loading'); setAttempt(value => value + 1); };
  return <g aria-busy={status === 'loading' || undefined} data-coin-artwork-state={status}>
    {status !== 'success' && <circle cx="120" cy="120" r="112" fill="#e9e4d9" aria-hidden="true" />}
    <image href={attempt ? `${src}${src.includes('?') ? '&' : '?'}image-retry=${attempt}` : src} width="240" height="240" className="loading-coin-artwork" style={{ opacity: status === 'success' ? 1 : 0 }}
      onLoad={() => setStatus('success')} onError={() => setStatus('error')} />
    {status === 'error' && <g role="button" tabIndex={0} aria-label="Retry coin artwork" onClick={event => { event.stopPropagation(); retry(); }} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); retry(); } }}>
      <rect x="46" y="203" width="148" height="30" rx="12" fill="#f7f2e8" /><text x="120" y="222" textAnchor="middle" fontSize="12" fill="#132019">Artwork unavailable · Retry</text>
    </g>}
  </g>;
}
