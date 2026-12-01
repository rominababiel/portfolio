import { useState, type FormEvent } from 'react';
import { profile } from '@/content/profile';
import { getContactErrorMessage } from '@/features/contact/contactErrorMessages';
import { sendContactMessage, type ContactFormValues } from '@/services/contactService';

type Status = 'idle' | 'loading' | 'success' | 'error';

const EMPTY: ContactFormValues = { name: '', email: '', message: '', website: '' };

const field =
  'w-full rounded-[10px] border border-line bg-surface px-4 py-3 text-[16px] text-ink placeholder:text-ink-3/70 transition-colors duration-200 focus:border-accent';
const label = 'text-[14px] font-medium text-ink-2';

export function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(EMPTY);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);

  const update = (key: keyof ContactFormValues) => (e: { target: { value: string } }) =>
    setValues((v) => ({ ...v, [key]: e.target.value }));

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('loading');
    setError(null);
    try {
      await sendContactMessage(values);
      setStatus('success');
      setValues(EMPTY);
    } catch (err) {
      setStatus('error');
      setError(getContactErrorMessage(err));
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="flex flex-col gap-2 rounded-[14px] bg-surface-2 p-6">
        <p className="text-[20px] font-semibold tracking-[-0.3px]">Mensaje enviado.</p>
        <p className="text-[16px] text-ink-3">Gracias por escribir. Te respondo a la brevedad.</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-2 cursor-pointer self-start text-[15px] text-accent hover:underline"
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex w-full max-w-[560px] flex-col gap-4" aria-label="Formulario de contacto">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-[6px]">
          <label htmlFor="contact-name" className={label}>
            Nombre
          </label>
          <input id="contact-name" name="name" type="text" autoComplete="name" required maxLength={80} value={values.name} onChange={update('name')} className={field} />
        </div>
        <div className="flex flex-col gap-[6px]">
          <label htmlFor="contact-email" className={label}>
            Email
          </label>
          <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={254} value={values.email} onChange={update('email')} className={field} />
        </div>
      </div>
      <div className="flex flex-col gap-[6px]">
        <label htmlFor="contact-message" className={label}>
          Mensaje
        </label>
        <textarea id="contact-message" name="message" required minLength={10} maxLength={2000} rows={5} value={values.message} onChange={update('message')} className={`${field} resize-y`} />
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-website">No completar</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={update('website')} />
      </div>
      {error && (
        <p role="alert" className="text-[15px] text-[#b4232c]">
          {error}{' '}
          {!error.includes('LinkedIn') ? null : (
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="underline">
              Ir a LinkedIn
            </a>
          )}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === 'loading'}
          className="flex cursor-pointer items-center gap-[10px] rounded-full bg-brand px-[22px] py-[14px] text-[16px] font-medium text-on-brand transition-colors duration-200 hover:bg-brand-hover disabled:cursor-wait disabled:opacity-70"
        >
          {status === 'loading' ? 'Enviando…' : 'Enviar mensaje'}
          {status !== 'loading' && <span aria-hidden="true">→</span>}
        </button>
        <span className="text-[14px] text-ink-3">Respondo en menos de 48 horas.</span>
      </div>
    </form>
  );
}
