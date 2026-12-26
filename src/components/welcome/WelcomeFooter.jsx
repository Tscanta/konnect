import { ArrowUp, Code2 } from 'lucide-react';

export default function WelcomeFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row">

          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
                K
              </span>
              <span className="text-xl font-bold tracking-tight text-slate-950">
                konnect<span className="text-blue-600">.</span>
              </span>
            </div>

            <p className="mt-4 text-sm leading-7 text-slate-500">
              Meet people. Remember conversations. Build meaningful
              connections. Every connection deserves a follow-up.
            </p>
          </div>

          <div className="flex flex-wrap gap-10">
            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Explore
              </h3>
              <div className="mt-4 flex flex-col gap-3 text-sm text-slate-500">
                <a href="#features" className="hover:text-blue-600">
                  Features
                </a>
                <a href="#how-it-works" className="hover:text-blue-600">
                  How it works
                </a>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-900">
                Connect
              </h3>
              <div className="mt-4 flex flex-col gap-3 text-sm text-slate-500">
                <a
                  href="https://github.com/vickyy217/konnect"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 hover:text-blue-600"
                >
                  <Code2 size={16} />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-100 pt-6 sm:flex-row">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} Konnect. All rights reserved.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-xs font-semibold text-slate-500 transition hover:text-blue-600"
          >
            Back to top
            <ArrowUp size={15} />
          </button>
        </div>
      </div>
    </footer>
  );
}