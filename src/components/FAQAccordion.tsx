import { useState } from 'react';
import type { FAQItem } from '../data/faqs';

interface FAQAccordionProps {
  items: FAQItem[];
  title: string;
}

export function FAQAccordion({ items, title }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-8">
      <h2 className="mb-6 text-2xl font-bold text-slate-800 dark:text-white">{title}</h2>
      <div className="space-y-3">
        {items.map((item, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-600"
          >
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="flex w-full items-center justify-between gap-4 bg-slate-50 px-5 py-4 text-start transition hover:bg-slate-100 dark:bg-slate-700/50 dark:hover:bg-slate-700"
              aria-expanded={openIndex === i}
            >
              <span className="text-sm font-semibold text-slate-700 dark:text-slate-200 sm:text-base">
                {item.q}
              </span>
              <svg
                className={`h-5 w-5 flex-shrink-0 text-brand-500 transition-transform duration-200 ${
                  openIndex === i ? 'rotate-180' : ''
                }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            <div
              className={`grid transition-all duration-200 ${
                openIndex === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 py-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
