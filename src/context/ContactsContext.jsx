import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { CONTACT_STATUSES, STATUS } from '../utils/constants';
import { getFollowUpCategory, getTodayDateString } from '../utils/dateUtils';
import { generateId } from '../utils/idUtils';
import { loadContacts, saveContacts } from '../utils/storage';
import { normalizeLinkedInUrl } from '../utils/validation';

const ContactsContext = createContext(null);

export function ContactsProvider({ children }) {
  const initialStateRef = useRef(null);
  if (initialStateRef.current === null) {
    initialStateRef.current = loadContacts();
  }

  const [contacts, setContacts] = useState(initialStateRef.current.contacts);
  const [storageError, setStorageError] = useState(initialStateRef.current.error);
  const hasMountedRef = useRef(false);

  // Persist every contact list change after initial hydration.
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    const result = saveContacts(contacts);
    if (!result.ok) {
      setStorageError(result.error);
    } else {
      setStorageError(null);
    }
  }, [contacts]);

  const addContact = useCallback((data) => {
    const newContact = {
      id: generateId(),
      name: data.name.trim(),
      role: (data.role || '').trim(),
      company: (data.company || '').trim(),
      linkedin: normalizeLinkedInUrl(data.linkedin),
      event: (data.event || '').trim(),
      notes: (data.notes || '').trim(),
      status: CONTACT_STATUSES.includes(data.status)
        ? data.status
        : STATUS.TO_FOLLOW_UP,
      followUpDate: (data.followUpDate || '').trim(),
      createdAt: getTodayDateString(),
    };

    setContacts((prev) => [newContact, ...prev]);
    return newContact;
  }, []);

  const updateContact = useCallback((id, updates) => {
    let updatedContact = null;

    setContacts((prev) =>
      prev.map((contact) => {
        if (contact.id !== id) return contact;

        updatedContact = {
          ...contact,
          name: updates.name !== undefined ? updates.name.trim() : contact.name,
          role: updates.role !== undefined ? updates.role.trim() : contact.role,
          company:
            updates.company !== undefined
              ? updates.company.trim()
              : contact.company,
          linkedin:
            updates.linkedin !== undefined
              ? normalizeLinkedInUrl(updates.linkedin)
              : contact.linkedin,
          event:
            updates.event !== undefined ? updates.event.trim() : contact.event,
          notes:
            updates.notes !== undefined ? updates.notes.trim() : contact.notes,
          status:
            updates.status !== undefined &&
            CONTACT_STATUSES.includes(updates.status)
              ? updates.status
              : contact.status,
          followUpDate:
            updates.followUpDate !== undefined
              ? updates.followUpDate.trim()
              : contact.followUpDate,
        };
        return updatedContact;
      })
    );

    return updatedContact;
  }, []);

  const deleteContact = useCallback((id) => {
    setContacts((prev) => prev.filter((contact) => contact.id !== id));
  }, []);

  const updateContactStatus = useCallback((id, nextStatus) => {
    if (!CONTACT_STATUSES.includes(nextStatus)) return;
    setContacts((prev) =>
      prev.map((contact) =>
        contact.id === id ? { ...contact, status: nextStatus } : contact
      )
    );
  }, []);

  const getContactById = useCallback(
    (id) => contacts.find((contact) => contact.id === id) || null,
    [contacts]
  );

  const dismissStorageError = useCallback(() => {
    setStorageError(null);
  }, []);

  const followUps = useMemo(() => {
    return contacts
      .filter((contact) => Boolean(contact.followUpDate))
      .slice()
      .sort((a, b) => a.followUpDate.localeCompare(b.followUpDate));
  }, [contacts]);

  const overdueCount = useMemo(() => {
    return followUps.filter(
      (contact) => getFollowUpCategory(contact.followUpDate) === 'overdue'
    ).length;
  }, [followUps]);

  const statusCounts = useMemo(() => {
    const counts = {
      All: contacts.length,
      [STATUS.TO_FOLLOW_UP]: 0,
      [STATUS.CONTACTED]: 0,
      [STATUS.REPLIED]: 0,
    };
    for (const contact of contacts) {
      if (counts[contact.status] !== undefined) {
        counts[contact.status] += 1;
      }
    }
    return counts;
  }, [contacts]);

  const value = useMemo(
    () => ({
      contacts,
      followUps,
      overdueCount,
      statusCounts,
      storageError,
      dismissStorageError,
      addContact,
      updateContact,
      deleteContact,
      updateContactStatus,
      getContactById,
    }),
    [
      contacts,
      followUps,
      overdueCount,
      statusCounts,
      storageError,
      dismissStorageError,
      addContact,
      updateContact,
      deleteContact,
      updateContactStatus,
      getContactById,
    ]
  );

  return (
    <ContactsContext.Provider value={value}>
      {children}
    </ContactsContext.Provider>
  );
}

export function useContacts() {
  const context = useContext(ContactsContext);
  if (!context) {
    throw new Error('useContacts must be used within a ContactsProvider.');
  }
  return context;
}
