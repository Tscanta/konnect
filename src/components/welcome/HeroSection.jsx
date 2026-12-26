import { useState } from 'react';
import { ArrowRight, Play, CheckCircle2 } from 'lucide-react';

export default function HeroSection({ onLogin }) {
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState('');

  const handleGetStarted = async () => {
    if (!onLogin || signingIn) return;
    setAuthError('');
    setSigningIn(true);
    try {
      await onLogin();
    } catch {
      setAuthError('Could not sign in with Google. Please try again.');
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-28">
        {/* Left: Hero content */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            Make every connection count
          </div>

          <h1 className="max-w-xl text-5xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-6xl lg:text-[3.5rem]">
            Every connection
            <br />
            deserves a
            <br />
            <span className="text-blue-600">follow-up.</span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
            Meet people. Remember conversations. Build meaningful connections.
            Keep track of the people you meet and never let a great connection
            fade away.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleGetStarted}
              disabled={signingIn}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
            >
              {signingIn ? 'Signing in...' : 'Get started'}
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() =>
                document.getElementById('how-it-works')?.scrollIntoView({
                  behavior: 'smooth',
                })
              }
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50 cursor-pointer"
            >
              <Play size={16} />
              See how it works
            </button>
          </div>

          {authError && (
            <p className="mt-3 text-sm font-medium text-red-600">{authError}</p>
          )}

          <div className="mt-8 flex items-center gap-2 text-sm text-slate-500">
            <CheckCircle2 size={17} className="text-emerald-500" />
            Built for hackathons, events and real-world networking.
          </div>
        </div>

        {/* Right: Dashboard preview */}
        <div className="relative">
          <div className="absolute -inset-5 rounded-[2rem] bg-blue-100/60 blur-3xl" />

          <div className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl shadow-slate-900/10 sm:p-7">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  Your connections
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Keep your network organized
                </p>
              </div>
              <div className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                Dashboard
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 py-6">
              <div className="rounded-xl bg-slate-50 p-3">
                <p className="text-2xl font-bold text-slate-900">24</p>
                <p className="mt-1 text-xs text-slate-500">Connections</p>
              </div>
              <div className="rounded-xl bg-blue-50 p-3">
                <p className="text-2xl font-bold text-blue-700">08</p>
                <p className="mt-1 text-xs text-slate-500">Follow-ups</p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-3">
                <p className="text-2xl font-bold text-emerald-700">12</p>
                <p className="mt-1 text-xs text-slate-500">Contacted</p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Recent connections
              </p>

              {[
                { name: 'Alex Morgan', role: 'Frontend Developer', status: 'To Follow Up', initials: 'AM', color: 'bg-violet-100 text-violet-700' },
                { name: 'Sarah Chen', role: 'Product Designer', status: 'Contacted', initials: 'SC', color: 'bg-amber-100 text-amber-700' },
                { name: 'Ryan Patel', role: 'AI/ML Engineer', status: 'Replied', initials: 'RP', color: 'bg-emerald-100 text-emerald-700' },
              ].map((person) => (
                <div
                  key={person.name}
                  className="flex items-center justify-between rounded-xl border border-slate-100 p-3"
                >
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${person.color}`}>
                      {person.initials}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {person.name}
                      </p>
                      <p className="text-xs text-slate-500">{person.role}</p>
                    </div>
                  </div>

                  <span className="hidden rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 sm:inline-block">
                    {person.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
              <p className="text-xs font-semibold text-blue-800">
                Your next follow-up
              </p>
              <p className="mt-1 text-sm font-medium text-slate-800">
                Reach out to someone you met at your last event.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}