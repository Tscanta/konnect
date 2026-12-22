import { useId, useMemo, useState } from 'react';
import { Plus, Search, SearchX, Users, X } from 'lucide-react';
import { useContacts } from '../context/ContactsContext';
import {
  CONTACT_STATUSES,
  STATUS_FILTER_ALL,
} from '../utils/constants';
import ContactList from '../components/contacts/ContactList';
import EmptyState from '../components/ui/EmptyState';

const FILTER_OPTIONS = [STATUS_FILTER_ALL, ...CONTACT_STATUSES];

export default function ContactsPage({ onAddContact, onSelectContact }) {
  const { contacts = [], statusCounts: contextStatusCounts } = useContacts();
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState(STATUS_FILTER_ALL);
  const searchId = useId();

  // Compute statusCounts locally if ContactsContext doesn't provide it
  const statusCounts = useMemo(() => {
    if (contextStatusCounts) return contextStatusCounts;

    return contacts.reduce(
      (acc, contact) => {
        acc[STATUS_FILTER_ALL] = (acc[STATUS_FILTER_ALL] || 0) + 1;
        if (contact?.status) {
          acc[contact.status] = (acc[contact.status] || 0) + 1;
        }
        return acc;
      },
      { [STATUS_FILTER_ALL]: 0 }
    );
  }, [contacts, contextStatusCounts]);

  const filteredContacts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return contacts.filter((contact) => {
      const matchesStatus =
        statusFilter === STATUS_FILTER_ALL || contact.status === statusFilter;

      if (!matchesStatus) return false;
      if (!query) return true;

      const nameMatch = (contact.name || '').toLowerCase().includes(query);
      const companyMatch = (contact.company || '').toLowerCase().includes(query);
      return nameMatch || companyMatch;
    });
  }, [contacts, searchQuery, statusFilter]);

  const hasActiveFilters =
    searchQuery.trim() !== '' || statusFilter !== STATUS_FILTER_ALL;

  const handleClearFilters = () => {
    setSearchQuery('');
    setStatusFilter(STATUS_FILTER_ALL);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Contacts
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            {contacts.length === 0
              ? 'Keep track of professionals you meet at events and hackathons.'
              : `${contacts.length} ${contacts.length === 1 ? 'connection' : 'connections'} saved in your network`}
          </p>
        </div>

        <button
          type="button"
          onClick={onAddContact}
          className="hidden sm:inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          Add Contact
        </button>
      </div>

      {/* Search & Status Filters */}
      {contacts.length > 0 && (
        <search className="space-y-3">
          <div className="relative">
            <label htmlFor={searchId} className="sr-only">
              Search contacts by name or company
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id={searchId}
              name="q"
              type="search"
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search by name or company..."
              className="block min-h-[44px] w-full rounded-xl border border-slate-200 bg-white pl-10 pr-10 text-base sm:text-sm text-slate-900 placeholder:text-slate-400 shadow-xs transition-colors hover:border-slate-300 focus-visible:border-blue-500 focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-blue-600"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 focus-visible:outline-2 focus-visible:outline-blue-600 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div
            role="group"
            aria-label="Filter contacts by status"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = statusFilter === option;
              const count = statusCounts?.[option] ?? 0;

              return (
                <button
                  key={option}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setStatusFilter(option)}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer ${
                    isSelected
                      ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900'
                  }`}
                >
                  <span>{option}</span>
                  <span
                    className={`inline-flex min-w-[18px] items-center justify-center rounded-full px-1 text-[11px] font-semibold ${
                      isSelected
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </search>
      )}

      {/* Results */}
      {contacts.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No contacts yet"
          description="Add people you meet at hackathons, conferences, workshops, or meetups to keep track of conversations and follow-ups."
          actionLabel="Add Your First Contact"
          onAction={onAddContact}
        />
      ) : filteredContacts.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No matching contacts"
          description="Try a different name, company, or status filter to find who you are looking for."
          actionLabel={hasActiveFilters ? 'Clear filters' : undefined}
          onAction={hasActiveFilters ? handleClearFilters : undefined}
        />
      ) : (
        <ContactList
          contacts={filteredContacts}
          onSelectContact={onSelectContact}
        />
      )}
    </div>
  );
}