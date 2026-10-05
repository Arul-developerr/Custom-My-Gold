import { useCallback, useLayoutEffect, useState, type ImgHTMLAttributes } from 'react';
import { createPortal } from 'react-dom';
import './loading-image.css';
import { imageDimensions } from './imageDimensions';

/** Keeps the original img DOM node/parent relationship and all existing sizing rules. */
export function LoadingImage({ src, className = '', onLoad, onError, loading, fetchPriority, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [result, setResult] = useState<{ src: string | undefined; status: 'success' | 'error'; attempt: number } | null>(null);
  const [retry, setRetry] = useState(0);
  const status = result && result.src === src && result.attempt === retry ? result.status : 'loading';
  const requestedSrc = retry && src && !src.startsWith('data:') ? `${src}${src.includes('?') ? '&' : '?'}image-retry=${retry}` : src;
  const attach = useCallback((node: HTMLImageElement | null) => {
    setImage(node);
    if (node?.complete && node.naturalWidth > 0) setResult({ src, status: 'success', attempt: retry });
  }, [src, retry]);
  const size = src ? imageDimensions[src.split('?')[0]] : undefined;
  return <><img width={size?.[0]} height={size?.[1]} {...props} ref={attach} src={requestedSrc} className={`${className} loading-image`} loading={fetchPriority === 'high' ? 'eager' : loading} fetchPriority={fetchPriority}
    data-image-state={status} aria-busy={status === 'loading' || undefined}
    onLoad={event => { setResult({ src, status: 'success', attempt: retry }); onLoad?.(event); }}
    onError={event => { setResult({ src, status: 'error', attempt: retry }); onError?.(event); }} />
    {status === 'error' && <ImageRetry image={image} label={props.alt} retry={() => setRetry(value => value + 1)} />}
  </>;
}

// Portal prevents nested buttons when an image belongs to a clickable product card.
function ImageRetry({ image, label, retry }: { image: HTMLImageElement | null; label?: string; retry: () => void }) {
  const [position, setPosition] = useState({ left: 8, top: 8, visible: false });
  useLayoutEffect(() => {
    const update = () => {
      const rect = image?.getBoundingClientRect();
      if (rect) setPosition({ left: Math.max(8, Math.min(rect.left + 8, window.innerWidth - 160)), top: Math.max(8, rect.bottom - 52), visible: rect.bottom > 0 && rect.top < window.innerHeight });
    };
    update(); window.addEventListener('scroll', update, true); window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update, true); window.removeEventListener('resize', update); };
  }, [image]);
  return position.visible ? createPortal(<button type="button" className="loading-image-retry" style={{ position: 'fixed', left: position.left, top: position.top, right: 'auto', bottom: 'auto' }} aria-label={`Retry image${label ? `: ${label}` : ''}`} onClick={event => { event.stopPropagation(); retry(); }}>Image unavailable · Retry</button>, document.body) : null;
}
