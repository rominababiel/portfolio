export interface ContactInput {
  name: string;
  email: string;
  message: string;
  website?: string;
}

export const LIMITS = { name: 80, email: 254, message: 2000, minMessage: 10 } as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type ContactError = 'invalid-body' | 'invalid-name' | 'invalid-email' | 'invalid-message';

export function parseContactInput(body: unknown): { ok: true; value: ContactInput } | { ok: false; error: ContactError } {
  if (!body || typeof body !== 'object') return { ok: false, error: 'invalid-body' };
  const raw = body as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === 'string' ? v.trim() : '');

  const name = str(raw.name);
  const email = str(raw.email);
  const message = str(raw.message);
  const website = str(raw.website);

  if (name.length < 2 || name.length > LIMITS.name) return { ok: false, error: 'invalid-name' };
  if (!EMAIL_PATTERN.test(email) || email.length > LIMITS.email) return { ok: false, error: 'invalid-email' };
  if (message.length < LIMITS.minMessage || message.length > LIMITS.message) return { ok: false, error: 'invalid-message' };

  return { ok: true, value: { name, email, message, website } };
}

export function buildContactEmail({ name, email, message }: ContactInput): { subject: string; text: string } {
  return {
    subject: `Contacto desde el portfolio: ${name}`,
    text: [`Nombre: ${name}`, `Email: ${email}`, '', message].join('\n'),
  };
}
