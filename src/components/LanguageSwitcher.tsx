import { useApp } from './AppContext';
import { LANGUAGES } from '../types';
import type { LanguageCode } from '../types';

interface LanguageSwitcherProps {
  togglePath: string;
}

export function LanguageSwitcher({ togglePath }: LanguageSwitcherProps) {
  const { lang, t } = useApp();

  return (
    <div
      className="flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-800"
      aria-label={t.languageSwitcher.label}
    >
      {LANGUAGES.map((l) => {
        const href = l.code === 'ar' ? `/ar${togglePath === '/' ? '/' : togglePath}` : togglePath;
        const isActive = lang === l.code;
        return (
          <a
            key={l.code}
            href={href}
            onClick={isActive ? (e) => e.preventDefault() : undefined}
            className={`rounded-md px-3 py-1.5 text-sm font-medium transition ${
              isActive
                ? 'bg-brand-600 text-white'
                : 'text-slate-600 hover:bg-brand-50 dark:text-slate-300 dark:hover:bg-brand-900/30'
            }`}
            aria-current={isActive ? 'true' : undefined}
          >
            {l.nativeLabel}
          </a>
        );
      })}
    </div>
  );
}

export type { LanguageCode };
