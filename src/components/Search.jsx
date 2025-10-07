export default function Search({ query, setQuery, sortKey, setSortKey, count }) {
  return (
    <div className="mb-4 flex flex-col gap-3 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative flex-1">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Super Search, name, email, company, city, phone…"
          className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 pr-10 shadow-sm outline-none transition focus:border-slate-300"
        />
      </div>

      <div className="flex items-center gap-2">
        <select
          value={sortKey}
          onChange={(e) => setSortKey(e.target.value)}
          className="rounded-2xl border border-slate-200 bg-white px-3 py-3 shadow-sm outline-none"
          aria-label="Sort contacts"
        >
          <option value="name-asc">Name A→Z</option>
          <option value="name-desc">Name Z→A</option>
          <option value="company-asc">Company A→Z</option>
          <option value="company-desc">Company Z→A</option>
        </select>

        <div className="rounded-2xl border border-slate-200 bg-white px-3 py-3 text-sm text-slate-600 shadow-sm">
          {count} result{count === 1 ? "" : "s"}
        </div>
      </div>
    </div>
  );
}
