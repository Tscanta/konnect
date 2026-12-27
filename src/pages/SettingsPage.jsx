import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Check,
  ChevronRight,
  Database,
  Download,
  KeyRound,
  LogOut,
  Palette,
  RotateCcw,
  Shield,
  Sparkles,
  Trash2,
  User,
} from 'lucide-react';
import { useContacts } from '../context/ContactsContext';

const DEFAULT_PREFS = {
  profile: {
    displayName: '',
    handle: '',
    defaultEvent: 'Hackathon / Meetup',
    bio: '',
    showCardPreview: true,
  },
  security: {
    sessionLockMinutes: 0,
    confirmBeforeDelete: true,
    hideEmailsInList: false,
  },
  appearance: {
    theme: 'light', // 'light' | 'slate' | 'system'
    density: 'comfortable', // 'compact' | 'comfortable'
    accent: 'blue', // 'blue' | 'indigo' | 'emerald'
  },
  notifications: {
    digestEnabled: true,
    overdueHighlight: true,
    defaultFollowUpDays: 3,
    quietHours: '22:00–07:00',
  },
  privacy: {
    rtdbMirror: true,
    analyticsOptOut: true,
  },
};

const SECTIONS = [
  {
    id: 'profile',
    title: 'Profile',
    description: 'Manage your personal information, handle, and live card preview.',
    icon: User,
  },
  {
    id: 'security',
    title: 'Account & Security',
    description: 'Inspect your Google session, RTDB scope, and destructive guards.',
    icon: Shield,
  },
  {
    id: 'appearance',
    title: 'Appearance',
    description: 'Tune surface tint, contact card density, and accent calibration.',
    icon: Palette,
  },
  {
    id: 'notifications',
    title: 'Notifications',
    description: 'Configure follow-up cadence defaults, overdue cues, and quiet hours.',
    icon: Bell,
  },
  {
    id: 'privacy',
    title: 'Data & Privacy',
    description: 'Export JSON/CSV snapshots, audit records, or clear local preferences.',
    icon: Database,
  },
];

function loadPrefs(storageKey) {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw);
    return {
      profile: { ...DEFAULT_PREFS.profile, ...parsed.profile },
      security: { ...DEFAULT_PREFS.security, ...parsed.security },
      appearance: { ...DEFAULT_PREFS.appearance, ...parsed.appearance },
      notifications: { ...DEFAULT_PREFS.notifications, ...parsed.notifications },
      privacy: { ...DEFAULT_PREFS.privacy, ...parsed.privacy },
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export default function SettingsPage({ user, onLogout }) {
  const { contacts = [] } = useContacts();
  const storageKey = `konnect:settings:${user?.uid || 'guest'}`;

  const [activeSection, setActiveSection] = useState(null);
  const [prefs, setPrefs] = useState(() => loadPrefs(storageKey));
  const [savedNotice, setSavedNotice] = useState('');
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const loaded = loadPrefs(storageKey);
    setPrefs((prev) => ({
      ...loaded,
      profile: {
        ...loaded.profile,
        displayName: loaded.profile.displayName || user?.displayName || '',
      },
    }));
  }, [storageKey, user?.displayName]);

  const persistPrefs = (nextPrefs, message = 'Preferences saved.') => {
    setPrefs(nextPrefs);
    try {
      localStorage.setItem(storageKey, JSON.stringify(nextPrefs));
      setSavedNotice(message);
      window.clearTimeout(persistPrefs._t);
      persistPrefs._t = window.setTimeout(() => setSavedNotice(''), 2200);
    } catch {
      setSavedNotice('Could not save preferences locally.');
    }
  };

  const updateSection = (sectionKey, patch) => {
    const next = {
      ...prefs,
      [sectionKey]: { ...prefs[sectionKey], ...patch },
    };
    persistPrefs(next);
  };

  const auditStats = useMemo(() => {
    const missingLinkedin = contacts.filter((c) => !c.linkedin).length;
    const missingEvent = contacts.filter((c) => !c.event).length;
    return { total: contacts.length, missingLinkedin, missingEvent };
  }, [contacts]);

  const exportJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      accountUid: user?.uid || 'guest',
      contacts,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `konnect-contacts-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setSavedNotice(`Exported ${contacts.length} contacts as JSON.`);
  };

  const exportCsv = () => {
    const headers = ['id', 'name', 'role', 'company', 'event', 'status', 'followUpDate', 'linkedin'];
    const escape = (v) => `"${String(v ?? '').replaceAll('"', '""')}"`;
    const lines = [
      headers.join(','),
      ...contacts.map((c) => headers.map((h) => escape(c[h])).join(',')),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `konnect-contacts-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    setSavedNotice(`Exported ${contacts.length} contacts as CSV.`);
  };

  const currentSection = SECTIONS.find((s) => s.id === activeSection);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          {currentSection ? (
            <button
              type="button"
              onClick={() => {
                setActiveSection(null);
                setConfirmReset(false);
              }}
              className="mb-2 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Settings
            </button>
          ) : null}
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            {currentSection ? currentSection.title : 'Settings'}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {currentSection
              ? currentSection.description
              : 'Manage your preferences and account settings.'}
          </p>
        </div>

        {savedNotice && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
            <Check className="h-3.5 w-3.5" />
            {savedNotice}
          </span>
        )}
      </div>

      {!currentSection && (
        <div className="space-y-3">
          {SECTIONS.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => setActiveSection(section.id)}
                className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-slate-200/90 bg-white p-5 text-left transition hover:border-blue-200 hover:shadow-xs cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {section.title}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {section.description}
                    </p>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-600" />
              </button>
            );
          })}
        </div>
      )}

      {activeSection === 'profile' && (
        <div className="grid gap-6 lg:grid-cols-[1.35fr_0.9fr]">
          <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Display name
              </label>
              <input
                type="text"
                value={prefs.profile.displayName}
                onChange={(e) => updateSection('profile', { displayName: e.target.value })}
                placeholder={user?.displayName || 'Your name'}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Public handle
              </label>
              <input
                type="text"
                value={prefs.profile.handle}
                onChange={(e) => updateSection('profile', { handle: e.target.value })}
                placeholder="@yourhandle"
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Default event tag for quick adds
              </label>
              <input
                type="text"
                value={prefs.profile.defaultEvent}
                onChange={(e) => updateSection('profile', { defaultEvent: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Short intro
              </label>
              <textarea
                rows={3}
                value={prefs.profile.bio}
                onChange={(e) => updateSection('profile', { bio: e.target.value })}
                placeholder="What you build, study, or look for at events..."
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
              <Sparkles className="h-3.5 w-3.5 text-blue-600" />
              Live Card Stamp
            </div>
            <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
              <p className="text-base font-bold text-slate-900">
                {prefs.profile.displayName || user?.displayName || 'Konnect Member'}
              </p>
              <p className="text-xs text-blue-600">
                {prefs.profile.handle || user?.email || 'google-auth'}
              </p>
              <p className="mt-3 text-xs text-slate-600">
                {prefs.profile.bio || 'No intro set yet.'}
              </p>
              <div className="mt-4 inline-flex rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-medium text-blue-700">
                Default: {prefs.profile.defaultEvent || 'Event'}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSection === 'security' && (
        <div className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-slate-50 p-4">
            <div className="flex items-center gap-3">
              <KeyRound className="h-5 w-5 text-blue-600" />
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {user?.email || 'Signed-in Google Account'}
                </p>
                <p className="text-xs text-slate-500">
                  RTDB path: <code className="text-slate-700">users/{user?.uid || 'uid'}/contacts</code>
                </p>
              </div>
            </div>
            {onLogout && (
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </button>
            )}
          </div>

          <label className="flex items-center justify-between gap-4 py-2 text-sm">
            <div>
              <p className="font-medium text-slate-900">Confirm before deleting contacts</p>
              <p className="text-xs text-slate-500">Prevents accidental removals from Realtime Database.</p>
            </div>
            <input
              type="checkbox"
              checked={prefs.security.confirmBeforeDelete}
              onChange={(e) => updateSection('security', { confirmBeforeDelete: e.target.checked })}
              className="h-4 w-4 accent-blue-600"
            />
          </label>

          <label className="flex items-center justify-between gap-4 py-2 text-sm">
            <div>
              <p className="font-medium text-slate-900">Mask emails in compact views</p>
              <p className="text-xs text-slate-500">Helpful when screen-sharing during demos.</p>
            </div>
            <input
              type="checkbox"
              checked={prefs.security.hideEmailsInList}
              onChange={(e) => updateSection('security', { hideEmailsInList: e.target.checked })}
              className="h-4 w-4 accent-blue-600"
            />
          </label>
        </div>
      )}

      {activeSection === 'appearance' && (
        <div className="space-y-6 rounded-2xl border border-slate-200 bg-white p-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Surface Theme
            </p>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {['light', 'slate', 'system'].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => updateSection('appearance', { theme: mode })}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold capitalize cursor-pointer ${
                    prefs.appearance.theme === mode
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Contact List Density
            </p>
            <div className="mt-3 grid grid-cols-2 gap-3">
              {['compact', 'comfortable'].map((density) => (
                <button
                  key={density}
                  type="button"
                  onClick={() => updateSection('appearance', { density })}
                  className={`rounded-xl border px-4 py-3 text-sm font-semibold capitalize cursor-pointer ${
                    prefs.appearance.density === density
                      ? 'border-blue-600 bg-blue-50 text-blue-700'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {density}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeSection === 'notifications' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
          <label className="flex items-center justify-between gap-4 text-sm">
            <div>
              <p className="font-medium text-slate-900">Daily follow-up digest</p>
              <p className="text-xs text-slate-500">Surface due and overdue connections at the top of Follow-ups.</p>
            </div>
            <input
              type="checkbox"
              checked={prefs.notifications.digestEnabled}
              onChange={(e) => updateSection('notifications', { digestEnabled: e.target.checked })}
              className="h-4 w-4 accent-blue-600"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Default follow-up window (days)
              </label>
              <input
                type="number"
                min={1}
                max={30}
                value={prefs.notifications.defaultFollowUpDays}
                onChange={(e) =>
                  updateSection('notifications', {
                    defaultFollowUpDays: Number(e.target.value) || 3,
                  })
                }
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                Quiet hours
              </label>
              <input
                type="text"
                value={prefs.notifications.quietHours}
                onChange={(e) => updateSection('notifications', { quietHours: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm"
              />
            </div>
          </div>
        </div>
      )}

      {activeSection === 'privacy' && (
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-slate-50 p-3.5">
              <p className="text-xl font-bold text-slate-900">{auditStats.total}</p>
              <p className="text-xs text-slate-500">Total contacts</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3.5">
              <p className="text-xl font-bold text-slate-900">{auditStats.missingLinkedin}</p>
              <p className="text-xs text-slate-500">Missing LinkedIn</p>
            </div>
            <div className="rounded-xl bg-slate-50 p-3.5">
              <p className="text-xl font-bold text-slate-900">{auditStats.missingEvent}</p>
              <p className="text-xs text-slate-500">Missing event tag</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={exportJson}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Export JSON
            </button>
            <button
              type="button"
              onClick={exportCsv}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Export CSV
            </button>
          </div>

          <div className="border-t border-slate-100 pt-4">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-2 text-xs font-semibold text-red-600 hover:text-red-700 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Reset local settings preferences
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    localStorage.removeItem(storageKey);
                    setPrefs(DEFAULT_PREFS);
                    setConfirmReset(false);
                    setSavedNotice('Settings reset to defaults.');
                  }} //lol 
                  className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Confirm reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="text-xs font-medium text-slate-500 hover:text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}