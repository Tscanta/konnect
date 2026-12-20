import { CONTACT_STATUSES, STATUS, STORAGE_KEY } from './constants.js';
import { getTodayDateString, parseLocalDate } from './dateUtils.js';
import { generateId } from './idUtils.js';

function toCleanString(value) {
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * Normalizes a contact object into the shared Konnect schema so missing
 * or corrupted fields never break the UI.
 */
export function normalizeContact(raw) {
  if (!raw || typeof raw !== 'object') return null;

  const name = toCleanString(raw.name);
  if (!name) return null;

  const rawStatus = toCleanString(raw.status);
  const status = CONTACT_STATUSES.includes(rawStatus)
    ? rawStatus
    : STATUS.TO_FOLLOW_UP;

  const rawFollowUp = toCleanString(raw.followUpDate);
  const followUpDate = parseLocalDate(rawFollowUp) ? rawFollowUp : '';

  const rawCreated = toCleanString(raw.createdAt);
  const createdAt = parseLocalDate(rawCreated) ? rawCreated : getTodayDateString();

  return {
    id: toCleanString(raw.id) || generateId(),
    name,
    role: toCleanString(raw.role),
    company: toCleanString(raw.company),
    linkedin: toCleanString(raw.linkedin),
    event: toCleanString(raw.event),
    notes: typeof raw.notes === 'string' ? raw.notes.trim() : '',
    status,
    followUpDate,
    createdAt,
  };
}

/**
 * Loads saved contacts from localStorage safely.
 * Returns { contacts, error } so corrupted data is handled gracefully.
 */
export function loadContacts() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { contacts: [], error: null };
    }

    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { contacts: [], error: null };
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return {
        contacts: [],
        error: 'Stored contact data was unreadable and has been reset.',
      };
    }

    const contacts = parsed.map(normalizeContact).filter(Boolean);
    return { contacts, error: null };
  } catch {
    return {
      contacts: [],
      error: 'Saved browser data could not be loaded. Starting fresh.',
    };
  }
}

/**
 * Persists contacts to localStorage safely.
 * Returns { ok, error }.
 */
export function saveContacts(contacts) {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return { ok: false, error: 'Browser storage is unavailable.' };
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(contacts));
    return { ok: true, error: null };
  } catch {
    return {
      ok: false,
      error: 'Could not save changes to browser storage. Please check available space.',
    };
  }
}
