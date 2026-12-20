import { Building2, Calendar, MapPin } from 'lucide-react';
import {
  formatDisplayDate,
  getFollowUpCategory,
  getInitials,
} from '../../utils/dateUtils';
import StatusBadge from '../ui/StatusBadge';

export default function ContactCard({ contact, onSelect }) {
  const initials = getInitials(contact.name);
  const followUpCategory = getFollowUpCategory(contact.followUpDate);
  const formattedFollowUp = formatDisplayDate(contact.followUpDate);

  const roleCompany = [contact.role, contact.company].filter(Boolean).join(' · ');

  return (
    <button
      type="button"
      onClick={() => onSelect(contact.id)}
      className="group flex h-full w-full flex-col rounded-xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-blue-200 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
    >
      <div className="flex items-start gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700"
          aria-hidden="true"
        >
          {initials}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="truncate text-sm font-semibold text-slate-900 group-hover:text-blue-700">
              {contact.name}
            </h3>
            <StatusBadge status={contact.status} />
          </div>
          {roleCompany ? (
            <p className="mt-1 flex items-center gap-1 truncate text-xs text-slate-600">
              <Building2 className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              <span className="truncate">{roleCompany}</span>
            </p>
          ) : (
            <p className="mt-1 text-xs text-slate-400">No role or company added</p>
          )}
        </div>
      </div>

      {(contact.event || contact.notes) && (
        <div className="mt-3.5 flex-1 space-y-2 border-t border-slate-100 pt-3">
          {contact.event && (
            <p className="flex items-center gap-1.5 truncate text-xs font-medium text-slate-600">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" aria-hidden="true" />
              <span className="truncate">{contact.event}</span>
            </p>
          )}
          {contact.notes && (
            <p className="line-clamp-2 text-xs leading-relaxed text-slate-500">
              {contact.notes}
            </p>
          )}
        </div>
      )}

      <div className="mt-3.5 flex items-center justify-between gap-2 pt-1 text-xs">
        {formattedFollowUp ? (
          <span
            className={`inline-flex items-center gap-1.5 font-medium ${
              followUpCategory === 'overdue'
                ? 'text-red-600'
                : followUpCategory === 'today'
                  ? 'text-amber-700'
                  : 'text-slate-600'
            }`}
          >
            <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              {followUpCategory === 'overdue'
                ? `Overdue · ${formattedFollowUp}`
                : followUpCategory === 'today'
                  ? `Follow up today`
                  : `Follow up · ${formattedFollowUp}`}
            </span>
          </span>
        ) : (
          <span className="text-slate-400">No follow-up set</span>
        )}

        <span className="font-medium text-blue-600 opacity-90 transition-opacity group-hover:opacity-100">
          View details
        </span>
      </div>
    </button>
  );
}
