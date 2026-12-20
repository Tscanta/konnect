export const STORAGE_KEY = 'konnect_contacts_v1';

export const STATUS = {
  TO_FOLLOW_UP: 'To Follow Up',
  CONTACTED: 'Contacted',
  REPLIED: 'Replied',
};

export const CONTACT_STATUSES = [
  STATUS.TO_FOLLOW_UP,
  STATUS.CONTACTED,
  STATUS.REPLIED,
];

export const STATUS_FILTER_ALL = 'All';

export const STATUS_STYLES = {
  [STATUS.TO_FOLLOW_UP]: {
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    dot: 'bg-amber-500',
    activeButton: 'bg-amber-50 text-amber-900 border-amber-300 ring-1 ring-amber-200',
  },
  [STATUS.CONTACTED]: {
    badge: 'bg-blue-50 text-blue-700 border-blue-200',
    dot: 'bg-blue-600',
    activeButton: 'bg-blue-50 text-blue-800 border-blue-300 ring-1 ring-blue-200',
  },
  [STATUS.REPLIED]: {
    badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dot: 'bg-emerald-600',
    activeButton: 'bg-emerald-50 text-emerald-800 border-emerald-300 ring-1 ring-emerald-200',
  },
};
