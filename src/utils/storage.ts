const PREFIX = "mmg:";

export function loadState<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function saveState<T>(key: string, value: T, strict = false): void {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value));
  } catch {
    if (strict) throw new Error('Your changes could not be saved. Please try again.');
    // Existing non-critical demo writes retain their previous behavior.
  }
}

export function clearAllState(): void {
  Object.keys(localStorage)
    .filter((k) => k.startsWith(PREFIX))
    .forEach((k) => localStorage.removeItem(k));
}
