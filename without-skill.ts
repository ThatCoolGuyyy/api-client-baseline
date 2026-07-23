const BASE = 'https://api.example.test/v1';
const TOKEN = 'sk_live_...';

export async function listNotes(cursor?: string) {
  const res = await fetch(
    `${BASE}/notes?cursor=${cursor ?? ''}`,
    { headers: { Authorization: `Bearer ${TOKEN}` } },
  );
  return res.json();
}
