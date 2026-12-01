export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
  website: string;
}

export class ContactRequestError extends Error {
  readonly code: string;
  constructor(code: string) {
    super(`Contact request failed: ${code}`);
    this.name = 'ContactRequestError';
    this.code = code;
  }
}

const ENDPOINT = '/api/contact';

export async function sendContactMessage(values: ContactFormValues): Promise<void> {
  let response: Response;
  try {
    response = await fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });
  } catch {
    throw new ContactRequestError('network-error');
  }

  if (response.ok) return;

  let code = 'unknown';
  try {
    const data = (await response.json()) as { error?: string };
    if (data.error) code = data.error;
  } catch {
    code = 'unknown';
  }
  throw new ContactRequestError(code);
}
