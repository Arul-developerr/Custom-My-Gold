import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { animateMotion, motionTokens, reducedMotion } from '../../utils/motion';

const SECTIONS = 'main section, [data-motion-reveal]';
const CARDS = '.home-worlds .grid > button, .invest-option-card, [data-motion-card]';
const VALUES = '[data-motion-value], .home-quote-price, .home-portfolio strong, .invest-current-price strong, .invest-preview strong, .invest-summary-values strong';

/** Progressive enhancement: content stays visible without JS/IntersectionObserver. */
export function MotionSystem() {
  const location = useLocation();
  useLayoutEffect(() => {
    const root = document.getElementById('root');
    if (!root) return;
    const tokens = motionTokens();
    const animations = new Set<Animation>();
    const run = (element: Element, frames: Keyframe[], duration = tokens.premium, delay = 0) => {
      const animation = animateMotion(element, frames, duration, delay);
      if (animation) { animations.add(animation); void animation.finished.then(() => animations.delete(animation), () => animations.delete(animation)); }
    };
    // Animate content only. Never transform an ancestor of the fixed navigation.
    const page = root.querySelector('.motion-route-frame:not([data-route-exiting]) main') ?? root.querySelector('main') ?? root.querySelector('.welcome-shell, .onboarding-shell, .otp-shell, .app-shell');
    page?.classList.add('motion-route');
    if (page && !page.hasAttribute('data-motion-page')) run(page, [{ opacity: 0, transform: `translateY(${tokens.page}px)` }, { opacity: 1, transform: 'translateY(0)' }]);
    const seen = new WeakSet<Element>();
    const values = new WeakMap<Element, string>();
    const previews = new WeakMap<Element, string>();
    const valueAnimations = new WeakMap<Element, Animation>();
    const reveal = (element: Element) => {
      if (reducedMotion()) return;
      if (element.matches('[data-motion-chart]')) {
        run(element, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], tokens.chart);
        return;
      }
      run(element, [{ opacity: 0, transform: `translateY(${tokens.reveal}px)` }, { opacity: 1, transform: 'translateY(0)' }]);
      element.querySelectorAll(CARDS).forEach((card, index) => run(card, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], tokens.premium, Math.min(index, 5) * tokens.stagger));
      if (element.matches('.home-hero, .invest-hero, .craft-hero')) {
        element.querySelectorAll('p, h1, button').forEach((child, index) => run(child, [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], tokens.premium, Math.min(index, 3) * tokens.stagger));
        const image = element.querySelector(':scope > img:not([aria-hidden="true"])');
        if (image) run(image, [{ opacity: .65, scale: '1.015' }, { opacity: 1, scale: '1' }], tokens.cinematic, 100);
      }
    };
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { observer.unobserve(entry.target); reveal(entry.target); }
    }), { threshold: .08 });
    const segments = new Set<HTMLElement>();
    const positionIndicator = (element: HTMLElement) => {
      const active = element.querySelector<HTMLElement>(':scope > button[aria-pressed="true"]');
      if (!active) return;
      element.style.setProperty('--motion-segment-x', `${active.offsetLeft}px`);
      element.style.setProperty('--motion-segment-y', `${active.offsetTop}px`);
      element.style.setProperty('--motion-segment-width', `${active.offsetWidth}px`);
      element.style.setProperty('--motion-segment-height', `${active.offsetHeight}px`);
    };
    const resize = new ResizeObserver(entries => entries.forEach(entry => positionIndicator(entry.target as HTMLElement)));
    const scan = () => {
      const typing = !!document.activeElement?.matches('input, textarea, [contenteditable="true"]');
      segments.forEach(element => { if (!element.isConnected) { resize.unobserve(element); segments.delete(element); } });
      root.querySelectorAll(`${SECTIONS}, [data-motion-chart]`).forEach(element => {
        if (element.closest('.gold-receipt-stage, .dashboard-design, [data-motion-managed], [data-route-exiting], [data-route-skeleton], .route-loading-overlay')) return;
        if (seen.has(element)) return;
        seen.add(element); observer.observe(element);
      });
      root.querySelectorAll(CARDS).forEach(element => element.classList.add('motion-card'));
      root.querySelectorAll('.invest-gold-button, .bg-brand-light-gold').forEach(element => element.classList.add('motion-gold'));
      root.querySelectorAll<HTMLElement>('[data-motion-segmented]').forEach(element => {
        if (!segments.has(element)) { segments.add(element); resize.observe(element); }
        positionIndicator(element);
      });
      root.querySelectorAll(VALUES).forEach(element => {
        const next = element.textContent ?? '';
        const previous = values.get(element);
        if (previous !== undefined && previous !== next) {
          valueAnimations.get(element)?.cancel();
          if (!typing) {
            const animation = animateMotion(element, [{ opacity: .45, transform: 'translateY(2px)' }, { opacity: 1, transform: 'translateY(0)' }], tokens.normal);
            if (animation) { valueAnimations.set(element, animation); animations.add(animation); void animation.finished.then(() => animations.delete(animation), () => animations.delete(animation)); }
          }
        }
        values.set(element, next);
      });
      root.querySelectorAll('[data-motion-preview]').forEach(element => {
        const next = element.getAttribute('data-motion-preview') ?? '';
        if (!typing && previews.has(element) && previews.get(element) !== next) run(element, [{ opacity: .45, scale: '.99' }, { opacity: 1, scale: '1' }], tokens.normal);
        previews.set(element, next);
      });
    };
    scan();
    let frame = 0;
    const mutations = new MutationObserver(() => {
      cancelAnimationFrame(frame); frame = requestAnimationFrame(scan);
    });
    mutations.observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['aria-pressed', 'data-motion-preview'] });
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const cancel = () => { if (preference.matches) animations.forEach(animation => animation.cancel()); };
    preference.addEventListener('change', cancel);
    return () => {
      cancelAnimationFrame(frame); mutations.disconnect(); observer.disconnect(); resize.disconnect();
      preference.removeEventListener('change', cancel); animations.forEach(animation => animation.cancel());
      if (!page?.hasAttribute('data-motion-page')) page?.classList.remove('motion-route');
    };
  }, [location.key]);
  return null;
}
