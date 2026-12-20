import ContactCard from './ContactCard';

export default function ContactList({ contacts, onSelectContact }) {
  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      {contacts.map((contact) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          onSelect={onSelectContact}
        />
      ))}
    </div>
  );
}
