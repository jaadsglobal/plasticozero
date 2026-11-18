const key = 'ng-analytics-consent';
export function readConsent(): string | null {
  try { return typeof window === 'undefined' ? null : window.localStorage.getItem(key); }
  catch { return null; }
}
export function saveConsent(accepted: boolean): boolean {
  try { window.localStorage.setItem(key,accepted?'accepted':'rejected'); return true; }
  catch { return false; }
}
