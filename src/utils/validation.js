import { parseLocalDate } from './dateUtils.js';

/**
 * Normalizes a LinkedIn URL input.
 * Accepts full URLs or bare "linkedin.com/in/..." / "www.linkedin.com/..." strings.
 * Returns empty string if input is blank.
 */
export function normalizeLinkedInUrl(rawValue) {
  if (typeof rawValue !== 'string') return '';
  const trimmed = rawValue.trim();
  if (!trimmed) return '';

  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  if (/^(www\.)?linkedin\.com\//i.test(trimmed)) {
    return `https://${trimmed}`;
  }

  return trimmed;
}

/**
 * Returns a safe http/https URL string for use in <a href>, or null if invalid/unsafe.
 */
export function getSafeExternalUrl(rawUrl) {
  const normalized = normalizeLinkedInUrl(rawUrl);
  if (!normalized) return null;

  try {
    const parsed = new URL(normalized);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.href;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Formats a LinkedIn URL for compact display (e.g., "linkedin.com/in/rahul-kumar").
 */
export function formatLinkedInDisplay(rawUrl) {
  const safeUrl = getSafeExternalUrl(rawUrl);
  if (!safeUrl) return '';
  try {
    const parsed = new URL(safeUrl);
    const host = parsed.hostname.replace(/^www\./i, '');
    const path = parsed.pathname.replace(/\/$/, '');
    return `${host}${path}`;
  } catch {
    return safeUrl;
  }
}

/**
 * Validates the Add/Edit Contact form fields.
 * Returns an object mapping field names to error messages.
 */
export function validateContactForm(values) {
  const errors = {};

  const name = typeof values.name === 'string' ? values.name.trim() : '';
  if (!name) {
    errors.name = 'Full name is required.';
  } else if (name.length < 2) {
    errors.name = 'Please enter at least 2 characters.';
  }

  const linkedin =
    typeof values.linkedin === 'string' ? values.linkedin.trim() : '';
  if (linkedin) {
    const safeUrl = getSafeExternalUrl(linkedin);
    if (!safeUrl) {
      errors.linkedin =
        'Enter a valid URL (e.g., https://linkedin.com/in/username).';
    }
  }

  const followUpDate =
    typeof values.followUpDate === 'string' ? values.followUpDate.trim() : '';
  if (followUpDate && !parseLocalDate(followUpDate)) {
    errors.followUpDate = 'Please select a valid follow-up date.';
  }

  return errors;
}
