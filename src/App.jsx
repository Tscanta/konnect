import { useEffect, useState } from 'react';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { AlertCircle, X } from 'lucide-react';
import { auth, googleProvider } from './firebase';
import { ContactsProvider, useContacts } from './context/ContactsContext';
import { useToast } from './hooks/useToast';
import { STATUS } from './utils/constants';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';
import MobileNav from './components/layout/MobileNav';
import ContactForm from './components/contacts/ContactForm';
import ContactDetails from './components/contacts/ContactDetails';
import Toast from './components/ui/Toast';
import ContactsPage from './pages/ContactsPage';
import FollowUpsPage from './pages/FollowUpsPage';
import SettingsPage from './pages/SettingsPage';
import WelcomePage from './pages/WelcomePage';
import LoginPage from './LoginPage';

function KonnectShell({ user, onLogout }) {
  const {
    contacts,
    followUps,
    overdueCount,
    storageError,
    dismissStorageError,
    addContact,
    updateContact,
    deleteContact,
    updateContactStatus,
    getContactById,
  } = useContacts();

  const { toast, showToast, dismissToast } = useToast();

  const [showWelcome, setShowWelcome] = useState(false);
  const [activeTab, setActiveTab] = useState('contacts');
  const [view, setView] = useState('list');
  const [selectedContactId, setSelectedContactId] = useState(null);

  const selectedContact = selectedContactId
    ? getContactById(selectedContactId)
    : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activeTab, view, selectedContactId, showWelcome]);

  const handleNavigate = (tab) => {
    setActiveTab(tab);
    setView('list');
    setSelectedContactId(null);
  };

  const handleOpenAdd = () => setView('add');

  const handleOpenDetails = (id) => {
    setSelectedContactId(id);
    setView('details');
  };

  const handleOpenEdit = (contact) => {
    setSelectedContactId(contact.id);
    setView('edit');
  };

  const handleSaveNew = async (formValues) => {
    const created = await addContact(formValues);
    setActiveTab('contacts');
    setSelectedContactId(null);
    setView('list');
    showToast(`${created?.name || formValues.name} added to your contacts.`);
  };

  const handleSaveEdit = async (formValues) => {
    if (!selectedContactId) return;
    await updateContact(selectedContactId, formValues);
    setView('details');
    showToast('Contact updated.');
  };

  const handleDelete = async (id) => {
    const target = getContactById(id);
    await deleteContact(id);
    setSelectedContactId(null);
    setView('list');
    showToast(target ? `${target.name} removed.` : 'Contact removed.');
  };

  const handleStatusChange = async (id, nextStatus) => {
    await updateContactStatus(id, nextStatus);
    showToast(`Status updated to ${nextStatus}.`);
  };

  const handleMarkContacted = async (id) => {
    await updateContactStatus(id, STATUS.CONTACTED);
    const target = getContactById(id);
    showToast(
      target ? `Marked ${target.name} as Contacted.` : 'Marked as Contacted.'
    );
  };

  const renderMainContent = () => {
    if (view === 'add') {
      return (
        <ContactForm
          onSave={handleSaveNew}
          onCancel={() => setView('list')}
        />
      );
    }

    if (view === 'edit' && selectedContact) {
      return (
        <ContactForm
          initialContact={selectedContact}
          onSave={handleSaveEdit}
          onCancel={() => setView('details')}
        />
      );
    }

    if (view === 'details' && selectedContact) {
      return (
        <ContactDetails
          contact={selectedContact}
          backLabel={
            activeTab === 'followups'
              ? 'Back to Follow-ups'
              : 'Back to Contacts'
          }
          onBack={() => {
            setSelectedContactId(null);
            setView('list');
          }}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      );
    }

    if (activeTab === 'settings') {
      return <SettingsPage user={user} onLogout={onLogout} />;
    }

    if (activeTab === 'followups') {
      return (
        <FollowUpsPage
          onSelectContact={handleOpenDetails}
          onMarkContacted={handleMarkContacted}
          onAddContact={handleOpenAdd}
          onViewContacts={() => handleNavigate('contacts')}
        />
      );
    }

    return (
      <ContactsPage
        onAddContact={handleOpenAdd}
        onSelectContact={handleOpenDetails}
      />
    );
  };

  if (showWelcome) {
    return (
      <WelcomePage
        user={user}
        onContinue={() => setShowWelcome(false)}
      />
    );
  }

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      <Sidebar
        activeTab={activeTab}
        onNavigate={handleNavigate}
        onAddContact={handleOpenAdd}
        totalContacts={contacts.length}
        followUpCount={followUps.length}
        overdueCount={overdueCount}
        user={user}
        onLogout={onLogout}
      />

      <Navbar
        onAddContact={handleOpenAdd}
        onLogoClick={() => handleNavigate('contacts')}
        showAddButton={view === 'list' && activeTab !== 'settings'}
        user={user}
        onLogout={onLogout}
      />

      <main className="min-h-[calc(100dvh-3.5rem)] px-4 pb-24 pt-6 sm:px-6 md:ml-64 md:min-h-dvh md:px-10 md:pb-12 md:pt-8">
        <div className="mx-auto max-w-4xl">
          {storageError && (
            <div
              role="alert"
              className="mb-5 flex items-start justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle
                  className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-600"
                  aria-hidden="true"
                />
                <span>{storageError}</span>
              </div>
              <button
                type="button"
                onClick={dismissStorageError}
                aria-label="Dismiss warning"
                className="rounded-md p-1 text-amber-600 hover:bg-amber-100 hover:text-amber-800 cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}

          {renderMainContent()}
        </div>
      </main>

      <MobileNav
        activeTab={activeTab}
        onNavigate={handleNavigate}
        overdueCount={overdueCount}
      />

      <Toast toast={toast} onDismiss={dismissToast} />
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return unsubscribe;
  }, []);

  const handleLogin = async () => {
    await signInWithPopup(auth, googleProvider);
  };

  const handleLogout = async () => {
    await signOut(auth);
  };

  if (authLoading) {
    return (
      <div className="min-h-dvh bg-[#F8FAFC] flex items-center justify-center">
        <div className="flex items-center gap-3 text-sm font-medium text-slate-600">
          <span className="h-4 w-4 rounded-full border-2 border-slate-300 border-t-[#0B5FFF] animate-spin" />
          <span>Checking session...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <WelcomePage onLogin={handleLogin} />;
  }

  return (
    <ContactsProvider user={user}>
      <KonnectShell user={user} onLogout={handleLogout} />
    </ContactsProvider>
  );
}