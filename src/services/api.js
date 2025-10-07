const BASE = "https://jsonplaceholder.typicode.com";

export async function getUsers() {
  const res = await fetch(`${BASE}/users`);
  if (!res.ok) throw new Error("Failed to fetch contacts");
  return res.json();
}