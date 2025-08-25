export const API_BASE = import.meta.env.VITE_API_BASE ?? 'http://localhost:4000';

export async function api<T>(path: string, body: unknown, method: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(await res.text());
  return res.json();
}
