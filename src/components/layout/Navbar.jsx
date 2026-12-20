import { Plus } from 'lucide-react';

export default function Navbar({ onAddContact, onLogoClick, showAddButton = true }) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-xs md:hidden">
      <button
        type="button"
        onClick={onLogoClick}
        className="flex items-center gap-2 rounded-lg py-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
          <svg
            width="18"
            height="18"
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
        <span className="text-base font-bold tracking-tight text-slate-900">
          Konnect
        </span>
      </button>

      {showAddButton && (
        <button
          type="button"
          onClick={onAddContact}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add
        </button>
      )}
    </header>
  );
}
