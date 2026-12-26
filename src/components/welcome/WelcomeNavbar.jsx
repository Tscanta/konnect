import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function WelcomeNavbar({ onLogin }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [signingIn, setSigningIn] = useState(false);
  const [authError, setAuthError] = useState('');

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({
      behavior: 'smooth',
    });
    setMenuOpen(false);
  };

  const handleAuthClick = async () => {
    if (!onLogin || signingIn) return;
    setAuthError('');
    setSigningIn(true);
    setMenuOpen(false);
    try {
      await onLogin();
    } catch {
      setAuthError('Could not sign in with Google. Please try again.');
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 cursor-pointer"
          aria-label="Konnect home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-lg font-bold text-white">
            K
          </span>
          <span className="text-xl font-bold tracking-tight text-slate-950">
            konnect<span className="text-blue-600">.</span>
          </span>
        </button>

        <div className="hidden items-center gap-9 md:flex">
          <button
            type="button"
            onClick={() => scrollTo('features')}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 cursor-pointer"
          >
            Features
          </button>
          <button
            type="button"
            onClick={() => scrollTo('how-it-works')}
            className="text-sm font-medium text-slate-600 hover:text-blue-600 cursor-pointer"
          >
            How it works
          </button>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={handleAuthClick}
            disabled={signingIn}
            className="px-4 py-2 text-sm font-semibold text-slate-700 hover:text-blue-600 disabled:opacity-60 cursor-pointer"
          >
            {signingIn ? 'Signing in...' : 'Log in'}
          </button>
          <button
            type="button"
            onClick={handleAuthClick}
            disabled={signingIn}
            className="flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-60 cursor-pointer"
          >
            {signingIn ? 'Signing in...' : 'Get started'}
            <ArrowUpRight size={16} />
          </button>
        </div>

        <button
          type="button"
          className="rounded-lg p-2 text-slate-700 md:hidden cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </nav>

      {authError && (
        <div className="border-t border-red-200 bg-red-50 px-5 py-2 text-center text-xs font-medium text-red-700">
          {authError}
        </div>
      )}

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-5 md:hidden">
          <div className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => scrollTo('features')}
              className="text-left text-sm font-medium text-slate-700"
            >
              Features
            </button>
            <button
              type="button"
              onClick={() => scrollTo('how-it-works')}
              className="text-left text-sm font-medium text-slate-700"
            >
              How it works
            </button>
            <button
              type="button"
              onClick={handleAuthClick}
              disabled={signingIn}
              className="text-left text-sm font-semibold text-slate-700 disabled:opacity-60"
            >
              {signingIn ? 'Signing in...' : 'Log in'}
            </button>
            <button
              type="button"
              onClick={handleAuthClick}
              disabled={signingIn}
              className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white disabled:opacity-60"
            >
              {signingIn ? 'Signing in...' : 'Get started'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}