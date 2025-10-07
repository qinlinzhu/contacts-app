export default function ViewDetails({ contact, onClose }) {
  return (
    <div className="fixed inset-0 z-40 flex">
      <aside className="ml-auto h-full w-full max-w-xl overflow-y-auto border-l border-slate-200 bg-white shadow-2xl">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <img
              src={`https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(contact.name)}&radius=50`}
              alt={contact.name}
              className="h-10 w-10 rounded-xl"
            />
            <div className="leading-tight">
              <h2
                className="text-lg font-semibold mb-0"
                style={{ marginBottom: "0.1rem" }}
              >
                {contact.name}
              </h2>
              <p
                className="text-sm text-slate-500 mt-0"
                style={{ marginTop: "0" }}
              >
                @{contact.username}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl border border-slate-200 px-3 py-2 text-sm hover:bg-slate-50"
          >
            Back
          </button>
        </div>

        <div className="p-4">
          <section className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="mb-3 text-sm font-semibold text-slate-700">
              Contact
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <strong className="text-slate-600">Email:</strong>{" "}
                <a
                  className="hover:underline"
                  href={`mailto:${contact.email}`}
                >
                  {contact.email}
                </a>
              </li>
              <li>
                <strong className="text-slate-600">Phone:</strong>{" "}
                <a
                  className="hover:underline"
                  href={`tel:${contact.phone}`}
                >
                  {contact.phone}
                </a>
              </li>
              <li>
                <strong className="text-slate-600">Website:</strong>{" "}
                <a
                  className="hover:underline"
                  href={`https://${contact.website}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {contact.website}
                </a>
              </li>
            </ul>
          </section>

          <section className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="mb-3 text-sm font-semibold text-slate-700">
              Company
            </h3>
            <p className="text-sm text-slate-700">
              <strong className="text-slate-600">Name:</strong>{" "}
              {contact.company?.name || "—"}
            </p>
            <p className="text-sm text-slate-700">
              <strong className="text-slate-600">Catchphrase:</strong>{" "}
              {contact.company?.catchPhrase || "—"}
            </p>
            <p className="text-sm text-slate-700">
              <strong className="text-slate-600">BS:</strong>{" "}
              {contact.company?.bs || "—"}
            </p>
          </section>

          <section className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
            <h3 className="mb-3 text-sm font-semibold text-slate-700">
              Address
            </h3>
            <div className="text-sm text-slate-700">
              <p>
                {contact.address?.suite}, {contact.address?.street}
              </p>
              <p>
                {contact.address?.city} {contact.address?.zipcode}
              </p>
              {contact.address?.geo && (
                <p className="mt-2 text-slate-500">
                  Coordinates: {contact.address.geo.lat},{" "}
                  {contact.address.geo.lng}
                </p>
              )}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}
