function Row({ label, value }) {
  return (
    <div className="flex items-center gap-2 truncate">
      <dt className="w-20 flex-shrink-0 text-slate-500">{label}</dt>
      <dd className="truncate">
        {value || <span className="text-slate-400">—</span>}
      </dd>
    </div>
  );
}

export default function CompactDetails({ c, onOpen }) {
  return (
    <article
      className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md"
    >
      <div className="flex items-start gap-2">
        <img
          src={`https://api.dicebear.com/9.x/initials/svg?seed=${encodeURIComponent(
            c.name
          )}&radius=50`}
          alt={c.name}
          className="h-12 w-12 flex-shrink-0 rounded-xl"
        />
        <div className="min-w-0 leading-tight">
          <h3
            className="truncate text-base font-semibold text-slate-900"
            style={{ margin: 0, lineHeight: 1.1 }}
          >
            {c.name}
          </h3>
          <p
            className="truncate text-sm text-slate-500"
            style={{ marginTop: "0.15rem", marginBottom: 0 }}
          >
            @{c.username}
          </p>
        </div>
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-2 text-sm text-slate-600">
        <Row
          label="Email"
          value={
            <a className="hover:underline" href={`mailto:${c.email}`}>
              {c.email}
            </a>
          }
        />
        <Row
          label="Phone"
          value={
            <a className="hover:underline" href={`tel:${c.phone}`}>
              {c.phone}
            </a>
          }
        />
        <Row label="City" value={c.address?.city} />
      </dl>

      <button
        onClick={() => onOpen(c)}
        className="mt-4 w-full rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:translate-y-[-1px] hover:shadow"
      >
        View details
      </button>
    </article>
  );
}
