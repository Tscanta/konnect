/**
 * Generates a unique contact ID using crypto.randomUUID when available,
 * with a timestamp + random suffix fallback for older browsers.
 */
export function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const randomPart = Math.random().toString(36).slice(2, 10);
  return `konnect-${Date.now().toString(36)}-${randomPart}`;
}
