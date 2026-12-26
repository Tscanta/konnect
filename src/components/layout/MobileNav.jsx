import { CalendarClock, Settings, Users } from 'lucide-react';

export default function MobileNav({
  activeTab,
  onNavigate,
  overdueCount,
}) {
  const tabs = [
  { id: 'contacts', label: 'Contacts', icon: Users, badge: 0 },
  {
    id: 'followups',
    label: 'Follow-ups',
    icon: CalendarClock,
    badge: overdueCount,
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    badge: 0,
  },
];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-xs md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[60px] flex-col items-center justify-center gap-1 py-2 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-blue-600 cursor-pointer ${
                isActive ? 'text-blue-600' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <span className="relative">
                <Icon className="h-5 w-5" aria-hidden="true" />
                {tab.badge > 0 && (
                  <span
                    className="absolute -top-1.5 -right-2.5 inline-flex min-w-[16px] items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold leading-4 text-white"
                    aria-label={`${tab.badge} overdue`}
                  >
                    {tab.badge}
                  </span>
                )}
              </span>
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
