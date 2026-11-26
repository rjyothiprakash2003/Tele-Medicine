const STORAGE_KEY = 'tmai_visitor_id';

/** Stable anonymous visitor id — required for consistent experiment assignment. */
export function getVisitorId(): string {
  if (typeof window === 'undefined') return 'ssr';
  try {
    const existing = window.localStorage.getItem(STORAGE_KEY);
    if (existing) return existing;
    const id = `visitor_${crypto.randomUUID()}`;
    window.localStorage.setItem(STORAGE_KEY, id);
    return id;
  } catch {
    return `visitor_session_${Date.now()}`;
  }
}
