import type { LegalContent } from '../../data/legalContent';
import { useApp } from '../AppContext';

interface LegalPageProps {
  content: LegalContent;
  homePath: string;
}

export function LegalPage({ content, homePath }: LegalPageProps) {
  const { t } = useApp();
  return (
    <div className="animate-fade-in mx-auto max-w-3xl">
      <a
        href={homePath}
        className="mb-6 flex items-center gap-1.5 text-sm font-medium text-brand-600 transition hover:text-brand-700 dark:text-brand-400"
      >
        <svg className="h-4 w-4 flip-x" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        {content.title}
      </a>
      <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-800 sm:p-10">
        <h1 className="mb-2 text-3xl font-bold text-slate-800 dark:text-white sm:text-4xl">{content.title}</h1>
        <p className="mb-8 text-sm text-slate-500 dark:text-slate-400">{t.pages.lastUpdated}: {content.lastUpdated}</p>
        <div className="space-y-8">
          {content.sections.map((section, i) => (
            <section key={i}>
              <h2 className="mb-3 text-xl font-bold text-slate-700 dark:text-slate-200">{section.heading}</h2>
              <p className="leading-relaxed text-slate-600 dark:text-slate-300">{section.body}</p>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
