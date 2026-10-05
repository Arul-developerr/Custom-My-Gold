/** Deterministic schedule: one print job per opening, with no random pauses. */
export function receiptTimeline(count: number, normal = 240, premium = 380, stagger = 60) {
  const firstDelay = 100;
  const span = Math.min(1050, Math.max(0, count - 1) * stagger * .65);
  const step = count > 1 ? span / (count - 1) : 0;
  return { rows: Array.from({ length: count }, (_, index) => ({ delay: firstDelay + index * step, duration: index >= count - 3 ? premium : normal })), duration: firstDelay + span + premium };
}
