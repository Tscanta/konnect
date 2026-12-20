const DATE_ONLY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Returns today's local date formatted as "YYYY-MM-DD".
 */
export function getTodayDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Parses a "YYYY-MM-DD" string into a local Date object at midnight.
 * Avoids timezone shifts caused by `new Date("YYYY-MM-DD")` (UTC parsing).
 */
export function parseLocalDate(dateString) {
  if (typeof dateString !== 'string') return null;
  const match = DATE_ONLY_PATTERN.exec(dateString.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);

  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return date;
}

/**
 * Returns the whole-day difference: targetDate - today.
 * Negative = overdue, 0 = today, positive = upcoming.
 */
export function getDaysFromToday(dateString) {
  const target = parseLocalDate(dateString);
  if (!target) return null;

  const today = parseLocalDate(getTodayDateString());
  const msPerDay = 24 * 60 * 60 * 1000;
  return Math.round((target.getTime() - today.getTime()) / msPerDay);
}

/**
 * Categorizes a follow-up date string as "overdue", "today", or "upcoming".
 */
export function getFollowUpCategory(dateString) {
  const diff = getDaysFromToday(dateString);
  if (diff === null) return null;
  if (diff < 0) return 'overdue';
  if (diff === 0) return 'today';
  return 'upcoming';
}

/**
 * Returns a human-readable relative label for a follow-up date.
 */
export function getRelativeFollowUpLabel(dateString) {
  const diff = getDaysFromToday(dateString);
  if (diff === null) return '';

  if (diff === 0) return 'Due today';
  if (diff === -1) return 'Overdue by 1 day';
  if (diff < -1) return `Overdue by ${Math.abs(diff)} days`;
  if (diff === 1) return 'Due tomorrow';
  return `In ${diff} days`;
}

const displayFormatter = new Intl.DateTimeFormat(undefined, {
  month: 'short',
  day: 'numeric',
  year: 'numeric',
});

/**
 * Formats a "YYYY-MM-DD" string for display (e.g., "Oct 25, 2026").
 */
export function formatDisplayDate(dateString) {
  const date = parseLocalDate(dateString);
  if (!date) return '';
  return displayFormatter.format(date);
}

/**
 * Extracts 1–2 uppercase initials from a contact's full name.
 */
export function getInitials(name) {
  if (typeof name !== 'string') return '?';
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
