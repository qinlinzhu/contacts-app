import Search from "./Search";
import CardsGrid from "./CardsGrid";
import ViewDetails from "./ViewDetails";
import SkeletonGrid from "./SkeletonGrid";
import { useContacts } from "../hooks/useContacts";
import { useState } from "react";

export default function App() {
  const { loading, error, filtered, query, setQuery, sortKey, setSortKey } = useContacts();
  const [selected, setSelected] = useState(null);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 p-4 sm:p-6">
          <div className="flex items-center gap-3">
            <h1 className="font-semibold sm:text-3xl" style={{ fontSize: "2rem" }}>
            Contacts
            </h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl p-4 sm:p-6">
        <Search query={query} setQuery={setQuery} sortKey={sortKey} setSortKey={setSortKey} count={filtered.length} />
        {error && <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</div>}
        {loading ? <SkeletonGrid /> : <CardsGrid contacts={filtered} onOpen={setSelected} />}
      </main>

      {selected && <ViewDetails contact={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
