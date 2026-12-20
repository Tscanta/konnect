import { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Calendar,
  Clock,
  ExternalLink,
  MapPin,
  MessageSquareText,
  Pencil,
  Trash2,
} from 'lucide-react';
import { CONTACT_STATUSES, STATUS_STYLES } from '../../utils/constants';
import {
  formatDisplayDate,
  getFollowUpCategory,
  getInitials,
  getRelativeFollowUpLabel,
} from '../../utils/dateUtils';
import {
  formatLinkedInDisplay,
  getSafeExternalUrl,
} from '../../utils/validation';
import ConfirmDialog from '../ui/ConfirmDialog';
import StatusBadge from '../ui/StatusBadge';

export default function ContactDetails({
  contact,
  backLabel = 'Back to Contacts',
  onBack,
  onEdit,
  onDelete,
  onStatusChange,
}) {
  const [confirmOpen, setConfirmOpen] = useState(false);

  const initials = getInitials(contact.name);
  const safeLinkedInUrl = getSafeExternalUrl(contact.linkedin);
  const linkedInDisplay = formatLinkedInDisplay(contact.linkedin);
  const followUpCategory = getFollowUpCategory(contact.followUpDate);
  const formattedFollowUp = formatDisplayDate(contact.followUpDate);
  const relativeFollowUp = getRelativeFollowUpLabel(contact.followUpDate);
  const formattedCreated = formatDisplayDate(contact.createdAt);

  return (
    <div className="mx-auto max-w-2xl">
      <div className="mb-5 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2 py-1 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer -ml-2"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          {backLabel}
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(contact)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            Edit
          </button>
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-red-200 bg-white px-3.5 py-1.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Delete
          </button>
        </div>
      </div>

      <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        {/* Profile Header */}
        <div className="border-b border-slate-100 p-5 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-lg font-bold text-white shadow-xs"
                aria-hidden="true"
              >
                {initials}
              </div>
              <div className="min-w-0">
                <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                  {contact.name}
                </h1>
                {contact.role || contact.company ? (
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-slate-600">
                    {contact.role && <span>{contact.role}</span>}
                    {contact.role && contact.company && (
                      <span className="text-slate-300" aria-hidden="true">
                        •
                      </span>
                    )}
                    {contact.company && (
                      <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
                        <Building2 className="h-4 w-4 text-slate-400" aria-hidden="true" />
                        {contact.company}
                      </span>
                    )}
                  </p>
                ) : (
                  <p className="mt-1 text-sm text-slate-400">
                    Role and company not added yet
                  </p>
                )}
              </div>
            </div>

            <div className="self-start">
              <StatusBadge status={contact.status} size="md" />
            </div>
          </div>

          {safeLinkedInUrl && (
            <div className="mt-5">
              <a
                href={safeLinkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Open LinkedIn Profile
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="mt-2 truncate text-xs text-slate-500">
                {linkedInDisplay}
              </p>
            </div>
          )}
        </div>

        {/* Status Switcher */}
        <div className="border-b border-slate-100 bg-slate-50/70 px-5 py-4 sm:px-7">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Update Status
          </p>
          <div
            className="mt-2.5 flex flex-wrap gap-2"
            role="group"
            aria-label="Contact status"
          >
            {CONTACT_STATUSES.map((statusOption) => {
              const isSelected = contact.status === statusOption;
              const styles = STATUS_STYLES[statusOption];

              return (
                <button
                  key={statusOption}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => onStatusChange(contact.id, statusOption)}
                  className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer ${
                    isSelected
                      ? styles.activeButton
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      isSelected ? styles.dot : 'bg-slate-300'
                    }`}
                    aria-hidden="true"
                  />
                  {statusOption}
                </button>
              );
            })}
          </div>
        </div>

        {/* Details Grid */}
        <div className="space-y-5 p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <MapPin className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                Event where we met
              </div>
              <p className="mt-1.5 text-sm font-medium text-slate-900">
                {contact.event || (
                  <span className="font-normal text-slate-400">Not specified</span>
                )}
              </p>
            </div>

            <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                Follow-up date
              </div>
              {formattedFollowUp ? (
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <span className="text-sm font-medium text-slate-900">
                    {formattedFollowUp}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2 py-0.5 text-xs font-medium ${
                      followUpCategory === 'overdue'
                        ? 'border-red-200 bg-red-50 text-red-700'
                        : followUpCategory === 'today'
                          ? 'border-amber-200 bg-amber-50 text-amber-800'
                          : 'border-blue-200 bg-blue-50 text-blue-700'
                    }`}
                  >
                    {relativeFollowUp}
                  </span>
                </div>
              ) : (
                <p className="mt-1.5 text-sm text-slate-400">Not scheduled</p>
              )}
            </div>
          </div>

          <div className="rounded-xl border border-slate-100 bg-slate-50/70 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <MessageSquareText className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              Conversation notes
            </div>
            {contact.notes ? (
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                {contact.notes}
              </p>
            ) : (
              <p className="mt-2 text-sm text-slate-400">
                No conversation notes recorded yet. Click Edit to add what you discussed.
              </p>
            )}
          </div>

          {!safeLinkedInUrl && (
            <div className="rounded-xl border border-dashed border-slate-200 p-4 text-sm text-slate-500">
              No LinkedIn profile saved yet.{' '}
              <button
                type="button"
                onClick={() => onEdit(contact)}
                className="font-medium text-blue-600 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
              >
                Add one
              </button>
            </div>
          )}

          {formattedCreated && (
            <p className="flex items-center gap-1.5 pt-1 text-xs text-slate-400">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              Added on {formattedCreated}
            </p>
          )}
        </div>
      </article>

      <ConfirmDialog
        open={confirmOpen}
        title={`Delete ${contact.name}?`}
        message="This will permanently remove this contact, their conversation notes, and any scheduled follow-up from your browser."
        confirmLabel="Delete Contact"
        cancelLabel="Cancel"
        onConfirm={() => {
          setConfirmOpen(false);
          onDelete(contact.id);
        }}
        onCancel={() => setConfirmOpen(false)}
      />
    </div>
  );
}
