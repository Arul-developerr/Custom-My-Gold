import { useLayoutEffect, useRef } from 'react';
import { m as motion, type Variants } from 'framer-motion';
import { BRAND_EMBLEM_SRC } from '../../data/brand';
import { useMotionSettings } from '../motion/useMotionSettings';
import './GoldAwakening.css';

export type GoldAwakeningMode = 'full' | 'short' | 'reduced';

interface GoldAwakeningProps {
  mode: GoldAwakeningMode;
  onSkip: () => void;
}

/** A single, finite reveal. The emblem itself is never filtered or altered. */
export function GoldAwakening({ mode, onSkip }: GoldAwakeningProps) {
  const { config, reduced } = useMotionSettings();
  const still = reduced || mode === 'reduced';
  const full = mode === 'full' && !still;
  const surface = useRef<HTMLDivElement>(null);
  const skip = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    surface.current?.focus({ preventScroll: true });
  }, []);

  const reveal = (delay: number, duration: number) => ({
    delay: still ? 0 : delay,
    duration: still ? 0 : duration,
    ease: config.ease,
  });
  const exit: Variants = {
    leave: (fast: boolean) => ({
      opacity: 0,
      scale: still || fast ? 1 : 1.015,
      transition: { duration: fast || still ? 0.12 : full ? 0.6 : 0.3, ease: config.ease },
    }),
  };

  return (
    <motion.div
      ref={surface}
      className="gold-awakening"
      data-intro-mode={still ? 'reduced' : mode}
      data-motion-managed
      role="dialog"
      aria-modal="true"
      aria-label="Opening CUSTOM MY GOLD"
      tabIndex={-1}
      initial={{ opacity: 1, scale: 1 }}
      variants={exit}
      exit="leave"
      onKeyDown={event => {
        if (event.key === 'Escape') onSkip();
        if (event.key === 'Tab') {
          event.preventDefault();
          skip.current?.focus();
        }
      }}
    >
      {!still && (
        <div className="gold-awakening-atmosphere" aria-hidden="true">
          <motion.div
            className="gold-awakening-light"
            initial={{ opacity: 0, x: -36, y: 20, scale: 0.8 }}
            animate={{ opacity: full ? 0.65 : 0.35, x: 0, y: 0, scale: 1 }}
            transition={reveal(full ? 0.5 : 0, full ? 0.7 : 0.4)}
          />
          {full && [0, 1, 2, 3].map(index => (
            <motion.span
              key={index}
              className={`gold-awakening-dust gold-awakening-dust-${index + 1}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: [0, 0.45, 0], y: -12 }}
              transition={reveal(0.6 + index * 0.12, 1.45)}
            />
          ))}
        </div>
      )}

      <div className="gold-awakening-brand">
        <motion.img
          className="gold-awakening-emblem"
          src={BRAND_EMBLEM_SRC}
          width={1342}
          height={1172}
          alt="CUSTOM MY GOLD emblem"
          draggable={false}
          fetchPriority="high"
          initial={{ opacity: still ? 1 : 0, scale: still ? 1 : 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={reveal(full ? 1 : 0.05, full ? 0.7 : 0.35)}
        />
        <motion.h1
          className="gold-awakening-name"
          initial={{ opacity: still ? 1 : 0, y: still ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reveal(full ? 1.6 : 0.15, full ? 0.45 : 0.25)}
        >CUSTOM MY GOLD</motion.h1>
        <motion.p
          className="gold-awakening-tagline"
          initial={{ opacity: still ? 1 : 0, y: still ? 0 : 5 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reveal(full ? 1.85 : 0.25, full ? 0.35 : 0.2)}
        >TURNING GOLD INTO YOUR FUTURE</motion.p>
      </div>

      <button ref={skip} type="button" className="gold-awakening-skip" onClick={onSkip}>
        Skip <span aria-hidden="true">→</span>
      </button>
    </motion.div>
  );
}
