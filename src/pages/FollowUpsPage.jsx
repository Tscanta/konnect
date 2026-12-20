import { useMemo } from 'react';
import { CalendarCheck2 } from 'lucide-react';
import { useContacts } from '../context/ContactsContext';
import { getFollowUpCategory } from '../utils/dateUtils';
import FollowUpList from '../components/followups/FollowUpList';
import EmptyState from '../components/ui/EmptyState';

export default function FollowUpsPage({
  onSelectContact,
  onMarkContacted,
  onAddContact,
  onViewContacts,
}) {
  const { contacts, followUps } = useContacts();

  const summary = useMemo(() => {
    let overdue = 0;
    let upcoming = 0;

    for (const contact of followUps) {
      if (getFollowUpCategory(contact.followUpDate) === 'overdue') {
        overdue += 1;
      } else {
        upcoming += 1;
      }
    }

    return { overdue, upcoming };
  }, [followUps]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Follow-ups
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Contacts with scheduled follow-up dates, sorted from earliest to latest.
          </p>
        </div>

        {followUps.length > 0 && (
          <div className="flex items-center gap-2 text-xs font-medium">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 ${
                summary.overdue > 0
                  ? 'border-red-200 bg-red-50 text-red-700'
                  : 'border-slate-200 bg-white text-slate-600'
              }`}
            >
              {summary.overdue} overdue
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-blue-700">
              {summary.upcoming} upcoming
            </span>
          </div>
        )}
      </div>

      {followUps.length === 0 ? (
        <EmptyState
          icon={CalendarCheck2}
          title="No follow-ups scheduled"
          description={
            contacts.length === 0
              ? 'Add a contact with a follow-up date and it will show up here automatically.'
              : 'Set a follow-up date on any contact to track overdue and upcoming check-ins here.'
          }
          actionLabel={contacts.length === 0 ? 'Add Contact' : 'View Contacts'}
          onAction={contacts.length === 0 ? onAddContact : onViewContacts}
        />
      ) : (
        <FollowUpList
          contacts={followUps}
          onSelectContact={onSelectContact}
          onMarkContacted={onMarkContacted}
        />
      )}
    </div>
  );
}
