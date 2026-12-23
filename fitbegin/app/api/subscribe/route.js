export async function POST(req) {
  const { email } = await req.json().catch(() => ({}));
  const ok = typeof email === 'string' && /^\S+@\S+\.\S+$/.test(email);
  return Response.json({ message: ok ? 'You are on the list.' : 'Enter a valid email address.' }, { status: ok ? 200 : 400 });
}
