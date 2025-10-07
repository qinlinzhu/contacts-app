import { useEffect, useMemo, useState } from "react";
import { getUsers } from "../services/api";

export function useContacts() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [sortKey, setSortKey] = useState("name-asc");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        setContacts(await getUsers());
        setError("");
      } catch (e) {
        setError(e.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = contacts.filter((c) => {
      if (!q) return true;
      const hay = [
        c.name, c.username, c.email, c.phone, c.website,
        c.company?.name, c.address?.city, c.address?.street
      ].filter(Boolean).join(" ").toLowerCase();
      return hay.includes(q);
    });

    const [key, dir] = sortKey.split("-");
    return list.sort((a, b) => {
      const va = (key === "company" ? a.company?.name : a[key])?.toString().toLowerCase();
      const vb = (key === "company" ? b.company?.name : b[key])?.toString().toLowerCase();
      if (va < vb) return dir === "asc" ? -1 : 1;
      if (va > vb) return dir === "asc" ? 1 : -1;
      return 0;
    });
  }, [contacts, query, sortKey]);

  return { loading, error, filtered, query, setQuery, sortKey, setSortKey };
}
