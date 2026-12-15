// Vercel runs this file at /api/contact. It passes contact form messages to Zapier,
// so the webhook address stays on the server. Set ZAPIER_WEBHOOK_URL in Vercel.

const LIMITS = { name: 100, email: 200, message: 5000 };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const reply = (status: number, error?: string) => Response.json(error ? { error } : { ok: true }, { status });

export async function POST(request: Request) {
  const webhook = process.env.ZAPIER_WEBHOOK_URL;
  if (!webhook) {
    console.error('ZAPIER_WEBHOOK_URL is not set');
    return reply(500, 'The contact form is not set up.');
  }

  let body: Record<string, unknown>;
  try {
    body = Object(await request.json());
  } catch {
    return reply(400, 'Invalid request.');
  }

  // People never see the "company" field, so only bots fill it in. Pretend it worked.
  if (body.company) return reply(200);

  const read = (key: keyof typeof LIMITS) => (typeof body[key] === 'string' ? body[key].trim() : '');
  const message = { name: read('name'), email: read('email'), message: read('message') };
  const tooLong = (Object.keys(LIMITS) as (keyof typeof LIMITS)[]).some((key) => message[key].length > LIMITS[key]);
  if (!message.name || !message.message || !EMAIL.test(message.email) || tooLong) {
    return reply(400, 'Please check your name, email and message.');
  }

  try {
    const response = await fetch(webhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Zapier returned ${response.status}`);
  } catch (error) {
    // Log the reason only. A full error could include the webhook address.
    console.error('Contact form:', error instanceof Error ? error.message : 'unknown error');
    return reply(502, 'The message could not be sent.');
  }
  return reply(200);
}
