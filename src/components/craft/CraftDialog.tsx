import { useId, type ReactNode, type RefObject } from 'react';
import { X } from 'lucide-react';
export function CraftDialog({ dialogRef, title, children }: { dialogRef: RefObject<HTMLDialogElement | null>; title: string; children: ReactNode }) {
  const id = useId();
  return <dialog className="craft-dialog" ref={dialogRef} aria-labelledby={id} onClick={event => { if (event.target === event.currentTarget) { const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close(); } }}>
    <div className="craft-dialog-heading"><h2 id={id}>{title}</h2><button type="button" aria-label={`Close ${title}`} onClick={() => dialogRef.current?.close()}><X size={19} /></button></div>{children}
  </dialog>;
}
