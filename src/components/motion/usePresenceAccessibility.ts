import { useLayoutEffect, useRef, type RefObject } from 'react';
import { useIsPresent } from 'framer-motion';

/** Decorative exits never duplicate field IDs; interrupted exits can become active again. */
export function usePresenceAccessibility(ref: RefObject<HTMLElement | null>) {
  const present = useIsPresent();
  const attributes = useRef<{ element: Element; id: string | null; labelFor: string | null }[]>([]);
  useLayoutEffect(() => {
    if (present) {
      attributes.current.forEach(({ element, id, labelFor }) => {
        if (id !== null) element.setAttribute('id', id);
        if (labelFor !== null) element.setAttribute('for', labelFor);
      });
      attributes.current = [];
    } else {
      attributes.current = Array.from(ref.current?.querySelectorAll('[id], label[for]') ?? []).map(element => ({ element, id: element.getAttribute('id'), labelFor: element.getAttribute('for') }));
      attributes.current.forEach(({ element }) => { element.removeAttribute('id'); element.removeAttribute('for'); });
    }
  }, [present, ref]);
  return present;
}
