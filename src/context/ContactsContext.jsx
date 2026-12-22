import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  ref,
  onValue,
  push,
  set,
  update,
  remove,
  serverTimestamp,
} from 'firebase/database';
import { db } from '../firebase';
import { STATUS } from '../utils/constants';

const ContactsContext = createContext(null);

export function ContactsProvider({ user, children }) {
  const [contacts, setContacts] = useState([]);
  const [storageError, setStorageError] = useState('');

  useEffect(() => {
    if (!user?.uid) {
      setContacts([]);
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
        }));

        rows.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        setContacts(rows);
        setStorageError('');
      },
      () => {
        setStorageError('Could not sync contacts from Realtime Database.');
      }
    );

    return () => unsubscribe();
  }, [user?.uid]);

  const addContact = async (values) => {
    if (!user?.uid) return null;
    const contactsRef = ref(db, `users/${user.uid}/contacts`);
    const newRef = push(contactsRef);
    const payload = {
      ...values,
      status: values.status || STATUS.NEW,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await set(newRef, payload);
    return { id: newRef.key, ...payload };
  };

  const updateContact = async (id, values) => {
    if (!user?.uid || !id) return;
    await update(ref(db, `users/${user.uid}/contacts/${id}`), {
      ...values,
      updatedAt: serverTimestamp(),
    });
  };

  const updateContactStatus = async (id, status) => {
    await updateContact(id, { status });
  };

  const deleteContact = async (id) => {
    if (!user?.uid || !id) return;
    await remove(ref(db, `users/${user.uid}/contacts/${id}`));
  };

  const getContactById = (id) => contacts.find((c) => c.id === id) || null;

  const followUps = useMemo(
    () => contacts.filter((c) => c.status !== STATUS.CONTACTED && c.followUpDate),
    [contacts]
  );

  const overdueCount = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    return followUps.filter((c) => c.followUpDate < today).length;
  }, [followUps]);

  const value = useMemo(
    () => ({
      contacts,
      followUps,
      overdueCount,
      storageError,
      dismissStorageError: () => setStorageError(''),
      addContact,
      updateContact,
      deleteContact,
      updateContactStatus,
      getContactById,
    }),
    [contacts, followUps, overdueCount, storageError]
  );

  return <ContactsContext.Provider value={value}>{children}</ContactsContext.Provider>;
}

export function useContacts() {
  const ctx = useContext(ContactsContext);
  if (!ctx) throw new Error('useContacts must be used inside ContactsProvider');
  return ctx;
}