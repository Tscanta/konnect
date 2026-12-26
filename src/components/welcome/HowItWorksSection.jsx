import {
  Handshake,
  NotebookPen,
  Send,
  ArrowDown,
} from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: Handshake,
    title: 'Meet someone new',
    description:
      'Connect with interesting people at hackathons, conferences, workshops and events.',
  },
  {
    number: '02',
    icon: NotebookPen,
    title: 'Save the connection',
    description:
      'Add their details, where you met and what you talked about. Keep the important context.',
  },
  {
    number: '03',
    icon: Send,
    title: 'Follow up and grow',
    description:
      'Remember who to reach out to and turn a one-time meeting into a meaningful connection.',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-blue-600">
            Simple by design
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            From hello to staying connected.
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600">
            Three simple steps. One better way to build your network.
          </p>
        </div>

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600">
                  <Icon size={28} />
                </div>

                <p className="mt-6 text-sm font-bold tracking-widest text-blue-600">
                  STEP {step.number}
                </p>

                <h3 className="mt-3 text-xl font-bold text-slate-950">
                  {step.title}
                </h3>

                <p className="mx-auto mt-4 max-w-sm text-sm leading-7 text-slate-600">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <div className="absolute right-0 top-7 hidden translate-x-1/2 text-slate-300 md:block">
                    <ArrowDown size={22} className="-rotate-90" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
