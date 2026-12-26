import {
  Users,
  MessageSquareText,
  CalendarCheck,
  ArrowUpRight,
} from 'lucide-react';

const features = [
  {
    icon: Users,
    title: 'Remember Every Connection',
    description:
      'Save the people you meet at hackathons, conferences, workshops and other events. Keep all your connections in one place.',
  },
  {
    icon: MessageSquareText,
    title: 'Keep Every Conversation',
    description:
      'Add personal notes about where you met, what you discussed and the details you do not want to forget.',
  },
  {
    icon: CalendarCheck,
    title: 'Never Miss a Follow-up',
    description:
      'Track who you need to reach out to and stay on top of your follow-ups. Turn quick introductions into lasting connections.',
  },
];

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Why Konnect?
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Networking doesn't end with a handshake.
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            The best connections are built over time. Konnect helps you
            remember people, conversations and the next step.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-slate-200 bg-white p-8 transition duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-900/5"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={23} />
                </div>

                <h3 className="mt-7 text-xl font-bold text-slate-950">
                  {feature.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {feature.description}
                </p>

                <div className="mt-7 flex items-center gap-2 text-sm font-semibold text-blue-600">
                  <span>Made for meaningful connections</span>
                  <ArrowUpRight size={16} />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}