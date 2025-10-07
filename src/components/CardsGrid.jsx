import ContactCard from "./CompactDetails";

export default function CardsGrid({ contacts, onOpen }) {
  if (contacts.length === 0) {
    return (
      <div className="grid place-items-center rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">
        No contacts match your search.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {contacts.map((c) => (
        <ContactCard key={c.id} c={c} onOpen={onOpen} />
      ))}
    </div>
  );
}
