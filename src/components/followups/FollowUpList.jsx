import { AlertCircle, CalendarDays } from 'lucide-react';
import { getFollowUpCategory } from '../../utils/dateUtils';
import FollowUpCard from './FollowUpCard';

export default function FollowUpList({
  contacts,
  onSelectContact,
  onMarkContacted,
}) {
  const overdue = [];
  const upcoming = [];

  for (const contact of contacts) {
    const category = getFollowUpCategory(contact.followUpDate);
    if (category === 'overdue') {
      overdue.push(contact);
    } else {
      upcoming.push(contact);
    }
  }

  return (
    <div className="space-y-8">
      {overdue.length > 0 && (
        <section aria-labelledby="overdue-heading">
          <div className="mb-3 flex items-center gap-2">
            <AlertCircle className="h-4.5 w-4.5 text-red-600" aria-hidden="true" />
            <h2
              id="overdue-heading"
              className="text-sm font-semibold uppercase tracking-wide text-red-700"
            >
              Overdue
            </h2>
            <span className="inline-flex min-w-[22px] items-center justify-center rounded-full bg-red-100 px-1.5 py-0.5 text-xs font-semibold text-red-700">
              {overdue.length}
            </span>
          </div>
          <div className="space-y-3">
            {overdue.map((contact) => (
              <FollowUpCard
                key={contact.id}
                contact={contact}
                onSelect={onSelectContact}
                onMarkContacted={onMarkContacted}
              />
            ))}
          </div>
        </section>
      )}

      {upcoming.length > 0 && (
        <section aria-labelledby="upcoming-heading">
          <div className="mb-3 flex items-center gap-2">
            <CalendarDays className="h-4.5 w-4.5 text-blue-600" aria-hidden="true" />
            <h2
              id="upcoming-heading"
              className="text-sm font-semibold uppercase tracking-wide text-slate-700"
            >
              Upcoming
            </h2>
            <span className="inline-flex min-w-[22px] items-center justify-center rounded-full bg-blue-100 px-1.5 py-0.5 text-xs font-semibold text-blue-700">
              {upcoming.length}
            </span>
          </div>
          <div className="space-y-3">
            {upcoming.map((contact) => (
              <FollowUpCard
                key={contact.id}
                contact={contact}
                onSelect={onSelectContact}
                onMarkContacted={onMarkContacted}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
