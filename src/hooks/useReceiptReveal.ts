import { useLayoutEffect, useRef, useState } from 'react';
import { animateMotion, motionTokens } from '../utils/motion';
import { receiptTimeline } from '../utils/receiptMotion';

/**
 * Adapted from receipt-pricing-v1.0.0 / ReceiptPricing.jsx (susanoo.ui).
 * Reuses its data-rp-row registry, measured row edges, inked rows, one print
 * job and cancellation pattern. Native WAAPI replaces Framer Motion's feed
 * value; clipping reveals reserved paper without animating layout height.
 * See third-party/receipt-pricing/LICENSE.md.
 */
export function useReceiptReveal(receiptKey: string) {
  const paperRef = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  useLayoutEffect(() => {
    const paper = paperRef.current;
    if (!paper) return;
    const rows = Array.from(paper.querySelectorAll<HTMLElement>('[data-rp-row]'));
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const animations: Animation[] = [];
    let alive = true;
    const finish = () => {
      if (!alive) return;
      paper.dataset.receiptState = 'complete';
      rows.forEach(row => row.classList.add('is-inked'));
      setReady(true);
    };
    if (preference.matches) { finish(); return; }
    paper.dataset.receiptState = 'revealing';
    const tokens = motionTokens();
    const timeline = receiptTimeline(rows.length, tokens.normal, tokens.premium, tokens.stagger);
    const body = paper.getBoundingClientRect();
    // The archive feeds to each row's bottom + EDGE. Here a thin eight-pixel
    // margin and percent clip boundaries keep the paper's layout stable.
    const frames: Keyframe[] = [{ clipPath: 'inset(0 0 100% 0)', offset: 0 }];
    rows.forEach((row, index) => {
      const edge = Math.min(100, (row.getBoundingClientRect().bottom - body.top + 8) / body.height * 100);
      frames.push({ clipPath: `inset(0 0 ${Math.max(0, 100 - edge)}% 0)`, offset: Math.min(.99, (timeline.rows[index].delay + tokens.normal * .6) / timeline.duration) });
      const animation = animateMotion(row, [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'translateY(0)' }], timeline.rows[index].duration, timeline.rows[index].delay);
      if (animation) { animations.push(animation); void animation.finished.then(() => { if (alive) row.classList.add('is-inked'); }, () => {}); }
    });
    frames.push({ clipPath: 'inset(0 0 0% 0)', offset: 1 });
    const feed = animateMotion(paper, frames, timeline.duration);
    if (feed) animations.push(feed);
    const appear = animateMotion(paper, [{ opacity: .3, transform: 'translateY(-8px)' }, { opacity: 1, transform: 'translateY(0)' }], tokens.premium);
    if (appear) animations.push(appear);
    void Promise.allSettled(animations.map(animation => animation.finished)).then(finish);
    const changePreference = () => { if (preference.matches) { animations.forEach(animation => animation.cancel()); finish(); } };
    preference.addEventListener('change', changePreference);
    return () => { alive = false; preference.removeEventListener('change', changePreference); animations.forEach(animation => animation.cancel()); };
  }, [receiptKey]);
  return { paperRef, ready };
}
