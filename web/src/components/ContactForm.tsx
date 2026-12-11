import { useState, type FormEvent } from 'react';

export default function ContactForm({ email }: { email: string }) {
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

    // Static-site friendly: open the user's mail client with prefilled content.
    // Replace with Formspree/Netlify Forms endpoint later if desired.
    const subject = encodeURIComponent(`رسالة من موقع LACFST — ${name}`);
    const body = encodeURIComponent(
      `الاسم: ${name}\nالبريد: ${from}\nالهاتف: ${phone}\n\nالرسالة:\n${message}`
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
          <span className="mb-1.5 block font-semibold">الاسم الكامل</span>
          <input
            required
            name="name"
            type="text"
            className="w-full rounded-2xl border border-brand-green/15 bg-white/80 px-4 py-3 outline-none ring-brand-gold focus:ring-2 dark:border-brand-gold/15 dark:bg-brand-petrol-deep/40"
          />
        </label>
        <label className="block text-sm">
          <span className="mb-1.5 block font-semibold">البريد الإلكتروني</span>
          <input
            required
            name="email"
            type="email"
            className="w-full rounded-2xl border border-brand-green/15 bg-white/80 px-4 py-3 outline-none ring-brand-gold focus:ring-2 dark:border-brand-gold/15 dark:bg-brand-petrol-deep/40"
          />
        </label>
      </div>
      <label className="block text-sm">
        <span className="mb-1.5 block font-semibold">رقم الهاتف</span>
        <input
          name="phone"
          type="tel"
          className="w-full rounded-2xl border border-brand-green/15 bg-white/80 px-4 py-3 outline-none ring-brand-gold focus:ring-2 dark:border-brand-gold/15 dark:bg-brand-petrol-deep/40"
        />
      </label>
      <label className="block text-sm">
        <span className="mb-1.5 block font-semibold">الرسالة</span>
        <textarea
          required
          name="message"
          rows={5}
          className="w-full rounded-2xl border border-brand-green/15 bg-white/80 px-4 py-3 outline-none ring-brand-gold focus:ring-2 dark:border-brand-gold/15 dark:bg-brand-petrol-deep/40"
        />
      </label>
      <button type="submit" className="btn-primary w-full sm:w-auto" disabled={status === 'sending'}>
        {status === 'sending' ? 'جاري التحضير...' : 'إرسال الرسالة'}
      </button>
      {status === 'sent' && (
        <p className="text-sm text-brand-green dark:text-brand-gold-soft">
          تم فتح تطبيق البريد لإرسال رسالتك إلى {email}.
        </p>
      )}
      {status === 'error' && (
        <p className="text-sm text-red-600">تعذّر فتح البريد. راسلونا مباشرة على {email}</p>
      )}
    </form>
  );
}
