import { AlertCircle, CheckCircle2, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const isError = toast.type === 'error';

  return (
    <div
      role="region"
      aria-label="Notifications"
      className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4 md:inset-x-auto md:right-6 md:bottom-6 md:justify-end md:px-0"
    >
      <div
        role="status"
        aria-live={isError ? 'assertive' : 'polite'}
        className={`animate-toast-in pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-xl border px-4 py-3 text-sm shadow-lg ${
          isError
            ? 'border-red-200 bg-red-50 text-red-900'
            : 'border-slate-200 bg-slate-900 text-white'
        }`}
      >
        {isError ? (
          <AlertCircle className="h-4.5 w-4.5 shrink-0 text-red-600" aria-hidden="true" />
        ) : (
          <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-400" aria-hidden="true" />
        )}
        <span className="flex-1 font-medium leading-snug">{toast.message}</span>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className={`rounded-md p-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer ${
            isError
              ? 'text-red-500 hover:bg-red-100 hover:text-red-700 focus-visible:outline-red-600'
              : 'text-slate-400 hover:bg-slate-800 hover:text-white focus-visible:outline-white'
          }`}
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
