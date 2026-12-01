// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from 'vitest';

interface SentMessage {
  subject: string;
  text: string;
  replyTo?: string;
}

const ses = { sent: [] as SentMessage[], failWith: null as Error | null };

vi.mock('../../api/_lib/ses.ts', async (importActual) => {
  const actual = await importActual<typeof import('../../api/_lib/ses.ts')>();
  return {
    ...actual,
    async sendContactEmail(message: SentMessage) {
      if (ses.failWith) throw ses.failWith;
      ses.sent.push(message);
    },
  };
});

const { default: handler } = await import('../../api/contact.ts');
const { EmailDeliveryError } = await import('../../api/_lib/ses.ts');

function post(body: unknown): Request {
  return new Request('http://localhost/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
}

const valid = { name: 'Ana López', email: 'ana@ejemplo.com', message: 'Hola Romina, tenemos una búsqueda de full stack.' };

describe('POST /api/contact', () => {
  beforeEach(() => {
    ses.sent = [];
    ses.failWith = null;
  });

  it('envía el mensaje con el remitente como Reply-To', async () => {
    const res = await handler.fetch(post(valid));
    expect(res.status).toBe(200);
    expect(ses.sent).toHaveLength(1);
    expect(ses.sent[0]).toMatchObject({ replyTo: 'ana@ejemplo.com', subject: 'Contacto desde el portfolio: Ana López' });
    expect(ses.sent[0].text).toContain('tenemos una búsqueda');
  });

  it('rechaza otros métodos', async () => {
    const res = await handler.fetch(new Request('http://localhost/api/contact'));
    expect(res.status).toBe(405);
  });

  it.each([
    ['invalid-body', '{no json'],
    ['invalid-name', { ...valid, name: 'A' }],
    ['invalid-email', { ...valid, email: 'ana@' }],
    ['invalid-message', { ...valid, message: 'corto' }],
  ])('devuelve 400 con %s', async (error, body) => {
    const res = await handler.fetch(post(body));
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error });
    expect(ses.sent).toHaveLength(0);
  });

  it('descarta en silencio los envíos que completan el campo trampa', async () => {
    const res = await handler.fetch(post({ ...valid, website: 'http://spam' }));
    expect(res.status).toBe(200);
    expect(ses.sent).toHaveLength(0);
  });

  it('responde 502 si SES falla', async () => {
    ses.failWith = new EmailDeliveryError(new Error('boom'));
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const res = await handler.fetch(post(valid));
    expect(res.status).toBe(502);
    expect(await res.json()).toEqual({ error: 'email-failed' });
    vi.restoreAllMocks();
  });
});
