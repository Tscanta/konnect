import {
  UserRound,
  ShieldCheck,
  Palette,
  Bell,
  Database,
} from 'lucide-react';

const settingsSections = [
  {
    icon: UserRound,
    title: 'Profile',
    description: 'Manage your personal information and profile details.',
  },
  {
    icon: ShieldCheck,
    title: 'Account & Security',
    description: 'Manage your account and security preferences.',
  },
  {
    icon: Palette,
    title: 'Appearance',
    description: 'Customize how Konnect looks on your device.',
  },
  {
    icon: Bell,
    title: 'Notifications',
    description: 'Manage reminders and notification preferences.',
  },
  {
    icon: Database,
    title: 'Data & Privacy',
    description: 'Manage your saved contacts and personal data.',
  },
];

export default function SettingsPage() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-900">
          Settings
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage your preferences and account settings.
        </p>
      </div>

      <div className="space-y-4">
        {settingsSections.map((section) => {
          const Icon = section.icon;

          return (
            <div
              key={section.title}
              className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                <Icon size={21} />
              </div>

              <div>
                <h2 className="font-semibold text-slate-900">
                  {section.title}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {section.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}