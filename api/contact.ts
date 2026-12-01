import { buildContactEmail, parseContactInput } from './_lib/contactMessage.ts';
import { MissingConfigError } from './_lib/env.ts';
import { json } from './_lib/http.ts';
import { EmailDeliveryError, sendContactEmail } from './_lib/ses.ts';

async function contact(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return json({ error: 'method-not-allowed' }, 405, { Allow: 'POST' });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ error: 'invalid-body' }, 400);
  }

  const parsed = parseContactInput(body);
  if (!parsed.ok) return json({ error: parsed.error }, 400);

  if (parsed.value.website) return json({ ok: true }, 200);

  try {
    await sendContactEmail({ ...buildContactEmail(parsed.value), replyTo: parsed.value.email });
    return json({ ok: true }, 200);
  } catch (error) {
    console.error('contact failed:', error instanceof Error ? error.name : 'UnknownError');
    if (error instanceof MissingConfigError) return json({ error: 'server-misconfigured' }, 500);
    if (error instanceof EmailDeliveryError) return json({ error: 'email-failed' }, 502);
    return json({ error: 'internal-error' }, 500);
  }
}

export default { fetch: contact };
