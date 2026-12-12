import { useApp } from './AppContext';
import { LanguageSwitcher } from './LanguageSwitcher';
import { CALCULATORS } from '../types';
import type { LanguageCode } from '../types';
import { calculatorPath } from '../lib/router';

interface NavbarProps {
  activeRoute: string;
  lang: LanguageCode;
  togglePath: string;
}

export function Navbar({ activeRoute, lang, togglePath }: NavbarProps) {
  const { t } = useApp();

  const isActive = (path: string) => activeRoute === path;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-700 bg-slate-950/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a
          href={lang === 'ar' ? '/ar/' : '/'}
          className="flex items-center gap-2 rounded-lg text-left transition-opacity hover:opacity-90"
          aria-label={t.nav.brand}
        >
          <img
            src={`${import.meta.env.BASE_URL}logo.webp`}
            alt={t.nav.brand}
            width={176}
            height={88}
            className="block h-auto max-h-[38px] w-auto max-w-[220px] object-contain"
          />
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {CALCULATORS.map((calc) => (
            <a
              key={calc.id}
              href={calculatorPath(calc.id, lang)}
              className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive(calculatorPath(calc.id, lang))
                  ? 'bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <span className="me-1.5">{calc.icon}</span>
              {t.calculators[calc.id].name}
            </a>
          ))}
          <a
            href={lang === 'ar' ? '/ar/blog' : '/blog'}
            className={`rounded-lg px-3 py-2 text-sm font-medium transition ${
              isActive(lang === 'ar' ? '/ar/blog' : '/blog')
                ? 'bg-brand-100 text-brand-700 dark:bg-brand-900/40 dark:text-brand-300'
                : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            {t.footer.links.blog}
          </a>
        </nav>

        <LanguageSwitcher togglePath={togglePath} />
      </div>
    </header>
  );
}
