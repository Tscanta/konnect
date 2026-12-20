import { Building2, Calendar, Check, ChevronRight, MapPin } from 'lucide-react';
import { STATUS } from '../../utils/constants';
import {
  formatDisplayDate,
  getFollowUpCategory,
  getInitials,
  getRelativeFollowUpLabel,
} from '../../utils/dateUtils';
import StatusBadge from '../ui/StatusBadge';

export default function FollowUpCard({
  contact,
  onSelect,
  onMarkContacted,
}) {
  const category = getFollowUpCategory(contact.followUpDate);
  const formattedDate = formatDisplayDate(contact.followUpDate);
  const relativeLabel = getRelativeFollowUpLabel(contact.followUpDate);
  const initials = getInitials(contact.name);

  const isOverdue = category === 'overdue';
  const isToday = category === 'today';
  const isAlreadyContacted = contact.status === STATUS.CONTACTED;
  const isReplied = contact.status === STATUS.REPLIED;

  const hasAction = !isAlreadyContacted && !isReplied;

  return (
    <div
      className={`flex gap-4 rounded-xl border bg-white p-4 transition-all sm:flex-row sm:items-center sm:justify-between ${
        hasAction ? 'flex-col' : 'flex-row items-center justify-between'
      } ${
        isOverdue
          ? 'border-red-200 bg-red-50/20 hover:border-red-300'
          : isToday
            ? 'border-amber-200 bg-amber-50/20 hover:border-amber-300'
            : 'border-slate-200 hover:border-blue-200'
      }`}
    >
      <button
        type="button"
        onClick={() => onSelect(contact.id)}
        className="group flex min-w-0 flex-1 items-start gap-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 rounded-lg cursor-pointer"
      >
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold ${
            isOverdue
              ? 'bg-red-100 text-red-700'
              : isToday
                ? 'bg-amber-100 text-amber-800'
                : 'bg-blue-50 text-blue-700'
          }`}
          aria-hidden="true"
        >
          {initials}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="truncate text-sm font-semibold text-slate-900 group-hover:text-blue-700">
              {contact.name}
            </h3>
            <StatusBadge status={contact.status} />
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
            {contact.company && (
              <span className="inline-flex items-center gap-1">
                <Building2 className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {contact.company}
              </span>
            )}
            {contact.event && (
              <span className="inline-flex items-center gap-1 text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                {contact.event}
              </span>
            )}
          </div>

          <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
              <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              {formattedDate}
            </span>
            <span
              className={`inline-flex items-center rounded-full border px-2 py-0.5 font-medium ${
                isOverdue
                  ? 'border-red-200 bg-red-50 text-red-700'
                  : isToday
                    ? 'border-amber-200 bg-amber-50 text-amber-800'
                    : 'border-blue-200 bg-blue-50 text-blue-700'
              }`}
            >
              {relativeLabel}
            </span>
          </div>
        </div>
      </button>

      <div className="flex shrink-0 items-center justify-end gap-2 sm:pl-2">
        {hasAction && (
          <button
            type="button"
            onClick={() => onMarkContacted(contact.id)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-medium text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
          >
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            Mark Contacted
          </button>
        )}

        <button
          type="button"
          onClick={() => onSelect(contact.id)}
          aria-label={`View details for ${contact.name}`}
          className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
