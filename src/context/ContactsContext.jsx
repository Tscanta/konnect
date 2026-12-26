import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  onValue,
  push,
  ref,
  remove,
  serverTimestamp,
  set,
  update,
} from 'firebase/database';
import { db } from '../firebase';
import { CONTACT_STATUSES, STATUS } from '../utils/constants';
import { getFollowUpCategory } from '../utils/dateUtils';
import { normalizeLinkedInUrl } from '../utils/validation';

const ContactsContext = createContext(null);

function normalizeContactPayload(values, existing = null) {
  const next = {};

  if (!existing || values.name !== undefined) {
    next.name = (values.name ?? existing?.name ?? '').trim();
  }
  if (!existing || values.role !== undefined) {
    next.role = (values.role ?? existing?.role ?? '').trim();
  }
  if (!existing || values.company !== undefined) {
    next.company = (values.company ?? existing?.company ?? '').trim();
  }
  if (!existing || values.linkedin !== undefined) {
    next.linkedin = normalizeLinkedInUrl(
      values.linkedin !== undefined ? values.linkedin : existing?.linkedin
    );
  }
  if (!existing || values.event !== undefined) {
    next.event = (values.event ?? existing?.event ?? '').trim();
  }
  if (!existing || values.notes !== undefined) {
    next.notes = (values.notes ?? existing?.notes ?? '').trim();
  }
  if (!existing || values.status !== undefined) {
    const candidateStatus = values.status ?? existing?.status;
    next.status = CONTACT_STATUSES.includes(candidateStatus)
      ? candidateStatus
      : existing?.status || STATUS.TO_FOLLOW_UP;
  }
  if (!existing || values.followUpDate !== undefined) {
    next.followUpDate = (
      values.followUpDate ??
      existing?.followUpDate ??
      ''
    ).trim();
  }

  return next;
}

export function ContactsProvider({ user, children }) {
  const [contacts, setContacts] = useState([]);
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    if (!user?.uid) {
      setContacts([]);
      setStorageError('');
      return;
    }

    const contactsRef = ref(db, `users/${user.uid}/contacts`);

    const unsubscribe = onValue(
      contactsRef,
      (snapshot) => {
        const raw = snapshot.val();
        if (!raw) {
          setContacts([]);
          setStorageError('');
          return;
        }

        const rows = Object.entries(raw).map(([id, value]) => ({
          id,
          ...value,
          name: value?.name || '',
          role: value?.role || '',
          company: value?.company || '',
          linkedin: value?.linkedin || '',
          event: value?.event || '',
          notes: value?.notes || '',
          status: CONTACT_STATUSES.includes(value?.status)
            ? value.status
            : STATUS.TO_FOLLOW_UP,
          followUpDate: value?.followUpDate || '',
        }));

        rows.sort((a, b) => {
          const aTime = typeof a.createdAt === 'number' ? a.createdAt : 0;
          const bTime = typeof b.createdAt === 'number' ? b.createdAt : 0;
          return bTime - aTime;
        });

        setContacts(rows);
        setStorageError('');
      },
      () => {
        setStorageError('Could not sync contacts from Realtime Database.');
      }
    );

    return () => unsubscribe();
  }, [user?.uid]);

  const addContact = useCallback(
    async (data) => {
      if (!user?.uid) return null;

      const contactsRef = ref(db, `users/${user.uid}/contacts`);
      const newRef = push(contactsRef);
      const normalized = normalizeContactPayload(data);
      const payload = {
        ...normalized,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };

      await set(newRef, payload);
      return { id: newRef.key, ...payload };
    },
    [user?.uid]
  );

  const updateContact = useCallback(
    async (id, updates) => {
      if (!user?.uid || !id) return null;

      const existing = contacts.find((contact) => contact.id === id) || null;
      const normalized = normalizeContactPayload(updates, existing);
      const payload = {
        ...normalized,
        updatedAt: serverTimestamp(),
      };

      await update(ref(db, `users/${user.uid}/contacts/${id}`), payload);
      return existing ? { ...existing, ...payload } : { id, ...payload };
    },
    [user?.uid, contacts]
  );

  const deleteContact = useCallback(
    async (id) => {
      if (!user?.uid || !id) return;
      await remove(ref(db, `users/${user.uid}/contacts/${id}`));
    },
    [user?.uid]
  );

  const updateContactStatus = useCallback(
    async (id, nextStatus) => {
      if (!CONTACT_STATUSES.includes(nextStatus)) return;
      await updateContact(id, { status: nextStatus });
    },
    [updateContact]
  );

  const getContactById = useCallback(
    (id) => contacts.find((contact) => contact.id === id) || null,
    [contacts]
  );

  const dismissStorageError = useCallback(() => {
    setStorageError('');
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