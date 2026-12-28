export async function POST() {
  return new Response(
    JSON.stringify({ error: 'A vásárlás jelenleg szünetel.' }),
    {
      status: 403,
      headers: { 'Content-Type': 'application/json' },
    }
  );
}
