import { useState, type FormEvent } from 'react';
import type { Lang } from '../i18n/config';
import { t } from '../i18n/ui';

type Labels = {
  name: string;
  email: string;
  phone: string;
  message: string;
  send: string;
  sending: string;
  sent: string;
  error: string;
  mailSubject: string;
};

export default function ContactForm({
  email,
  lang = 'ar',
  labels,
}: {
  email: string;
  lang?: Lang;
  labels?: Partial<Labels>;
}) {
  const copy = t(lang);
  const L: Labels = {
    name: labels?.name ?? copy.formName,
    email: labels?.email ?? copy.formEmail,
    phone: labels?.phone ?? copy.formPhone,
    message: labels?.message ?? copy.formMessage,
    send: labels?.send ?? copy.formSend,
    sending: labels?.sending ?? copy.formSending,
    sent: labels?.sent ?? copy.formSent,
    error: labels?.error ?? copy.formError,
    mailSubject: labels?.mailSubject ?? copy.mailSubject,
  };

  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') || '');
    const from = String(data.get('email') || '');
    const phone = String(data.get('phone') || '');
    const message = String(data.get('message') || '');

    setStatus('sending');

    const subject = encodeURIComponent(`${L.mailSubject} — ${name}`);
    const body = encodeURIComponent(
      lang === 'en'
        ? `Name: ${name}\nEmail: ${from}\nPhone: ${phone}\n\nMessage:\n${message}`
        : `الاسم: ${name}\nالبريد: ${from}\nالهاتف: ${phone}\n\nالرسالة:\n${message}`,
    );

    try {
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      setStatus('sent');
      form.reset();
    } catch {
      setStatus('error');
    }
  };

  return (
    <form onSubmit={onSubmit} className="card-surface space-y-4 p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold">{L.name}</span>
          <input
            required
            name="name"
            type="text"
            className="w-full rounded-2xl border border-brand-green/15 bg-white/80 px-4 py-3 outline-none ring-brand-gold focus:ring-2 dark:border-brand-gold/15 dark:bg-brand-petrol-deep/40"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold">{L.email}</span>
          <input
            required
            name="email"
            type="email"
            className="w-full rounded-2xl border border-brand-green/15 bg-white/80 px-4 py-3 outline-none ring-brand-gold focus:ring-2 dark:border-brand-gold/15 dark:bg-brand-petrol-deep/40"
          />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1.5 block font-semibold">{L.phone}</span>
        <input
          name="phone"
          type="tel"
          className="w-full rounded-2xl border border-brand-green/15 bg-white/80 px-4 py-3 outline-none ring-brand-gold focus:ring-2 dark:border-brand-gold/15 dark:bg-brand-petrol-deep/40"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-semibold">{L.message}</span>
        <textarea
          required
          name="message"
          rows={5}
          className="w-full rounded-2xl border border-brand-green/15 bg-white/80 px-4 py-3 outline-none ring-brand-gold focus:ring-2 dark:border-brand-gold/15 dark:bg-brand-petrol-deep/40"
        />
      </label>
      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status === 'sending'}>
        {status === 'sending' ? L.sending : L.send}
      </button>
      {status === 'sent' && (
        <p className="text-sm text-brand-green dark:text-brand-gold-soft">
          {L.sent} ({email})
        </p>
      )}
      {status === 'error' && <p className="text-sm text-red-600">{L.error}</p>}
    </form>
  );
}
