import { useState, type ReactNode } from 'react';

interface Committee {
  id: string;
  title: string;
  icon: string;
  summary: string;
  tasks: string[];
}

const iconPaths: Record<string, ReactNode> = {
  research: (
    <path d="M7 4h7l4 4v12H7V4Z M14 4v4h4M9 12h6M9 15h4" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill="none" />
  ),
  carbon: (
    <>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" fill="none" />
      <path d="M9 10.5h2.2a1.8 1.8 0 0 1 0 3.6H9V8.8h2.1M14.2 15.2 16.8 8.8M17.5 15.2 14.9 8.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </>
  ),
  energy: <path d="M13 2 5 13h6l-1 9 9-12h-6l1-8Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill="none" />,
  users: (
    <>
      <circle cx="9" cy="8" r="3" stroke="currentColor" strokeWidth="1.6" fill="none" />
      <path d="M3.5 18.5c.8-3 2.8-4.5 5.5-4.5s4.7 1.5 5.5 4.5" stroke="currentColor" strokeWidth="1.6" fill="none" />
    </>
  ),
  megaphone: <path d="M4 10v4l3 1 8 3V6L7 9l-3 1Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" fill="none" />,
  globe: (
    <>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" fill="none" />
      <path d="M3.5 12h17" stroke="currentColor" strokeWidth="1.6" fill="none" />
    </>
  ),
  policy: <path d="M12 3 5 6v5c0 4.5 2.9 7.8 7 9 4.1-1.2 7-4.5 7-9V6l-7-3Z" stroke="currentColor" strokeWidth="1.6" fill="none" />,
  spark: <path d="M12 3v4M12 17v4M3 12h4M17 12h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />,
  sea: <path d="M3 15c1.5-1 3-1 4.5 0s3 1 4.5 0 3-1 4.5 0 3 1 4.5 0M7 11c1.2-3 3.2-5 5-6 1.8 1 3.8 3 5 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" fill="none" />,
  leaf: <path d="M5 19c8-1 13-7 14-15-7 1-14 6-14 15Z" stroke="currentColor" strokeWidth="1.6" fill="none" />,
};

export default function CommitteesAccordion({ items }: { items: Committee[] }) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => {
        const open = openId === item.id;
        return (
          <article
            key={item.id}
            className={`card-surface overflow-hidden ${open ? 'shadow-glow ring-1 ring-brand-gold/40' : 'hover:-translate-y-2'}`}
          >
            <button
              type="button"
              className="flex w-full items-start gap-4 p-5 text-start"
              aria-expanded={open}
              onClick={() => setOpenId(open ? null : item.id)}
            >
              <span
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-green/10 text-brand-green transition-all duration-700 ease-expo dark:bg-brand-gold/10 dark:text-brand-gold-soft ${open ? 'rotate-6 rounded-[1.35rem_0.85rem_1.25rem_1rem] bg-brand-green text-white dark:bg-brand-gold dark:text-brand-green-deep' : ''}`}
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
                  {iconPaths[item.icon] ?? iconPaths.leaf}
                </svg>
              </span>
              <span className="flex-1">
                <span className="block font-display text-lg font-bold text-brand-green dark:text-brand-gold-soft">{item.title}</span>
                <span className="mt-1 block text-sm leading-7 text-[var(--muted)]">{item.summary}</span>
              </span>
              <span className={`mt-1 text-brand-gold transition-transform duration-500 ease-expo ${open ? 'rotate-180' : ''}`} aria-hidden="true">
                ▾
              </span>
            </button>
            <div
              className={`grid transition-all duration-700 ease-expo ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
              <div className="overflow-hidden">
                <ul className="space-y-2 border-t border-brand-green/10 px-5 pb-5 pt-3 dark:border-brand-gold/10">
                  {item.tasks.map((task) => (
                    <li key={task} className="flex gap-2 text-sm leading-7 text-[var(--fg)]">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-gold" />
                      <span>{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
