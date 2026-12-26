import { CalendarClock, Plus, Settings, Users } from 'lucide-react';
function KonnectLogo() {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs">
        <svg
          width="20"
          height="20"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M10.5 8.5V23.5M21.5 8.5L13.5 16L21.5 23.5"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="21.5" cy="8.5" r="2" fill="#BFDBFE" />
          <circle cx="21.5" cy="23.5" r="2" fill="#BFDBFE" />
        </svg>
      </div>
      <div className="min-w-0">
        <span className="block text-base font-bold tracking-tight text-slate-900">
          Konnect
        </span>
        <span className="block text-[11px] font-medium text-slate-500">
          Network Manager
        </span>
      </div>
    </div>
  );
}

export default function Sidebar({
  activeTab,
  onNavigate,
  onAddContact,
  totalContacts,
  followUpCount,
  overdueCount,
}) {
  const navItems = [
  {
    id: 'contacts',
    label: 'Contacts',
    icon: Users,
    count: totalContacts,
    alert: false,
  },
  {
    id: 'followups',
    label: 'Follow-ups',
    icon: CalendarClock,
    count: overdueCount > 0 ? overdueCount : followUpCount,
    alert: overdueCount > 0,
    ariaSuffix: overdueCount > 0 ? 'overdue' : 'scheduled',
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    count: 0,
    alert: false,
  },
];

  return (
    <aside className="hidden md:fixed md:inset-y-0 md:left-0 md:flex md:w-64 md:flex-col md:border-r md:border-slate-200 md:bg-white">
      <div className="flex h-16 items-center border-b border-slate-100 px-5">
        <KonnectLogo />
      </div>

      <div className="flex flex-1 flex-col gap-6 px-3.5 py-5">
        <button
          type="button"
          onClick={onAddContact}
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Contact
        </button>

        <nav aria-label="Main navigation" className="flex flex-col gap-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`group flex min-h-[42px] w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4.5 w-4.5 shrink-0 ${
                      isActive
                        ? 'text-blue-600'
                        : 'text-slate-400 group-hover:text-slate-600'
                    }`}
                    aria-hidden="true"
                  />
                  {item.label}
                </span>
                {item.count > 0 && (
                  <span
                    className={`inline-flex min-w-[22px] items-center justify-center rounded-full px-1.5 py-0.5 text-xs font-semibold ${
                      item.alert
                        ? 'bg-red-100 text-red-700'
                        : isActive
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-slate-100 text-slate-600'
                    }`}
                    aria-label={
                      item.ariaSuffix
                        ? `${item.count} ${item.ariaSuffix}`
                        : `${item.count} total`
                    }
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-slate-100 p-4">
        <div className="rounded-xl bg-slate-50 p-3.5">
          <p className="text-xs font-medium text-slate-700">Saved locally</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Your contacts are stored privately in this browser using localStorage.
          </p>
        </div>
      </div>
    </aside>
  );
}
