import { useApp } from './AppContext';
import { CALCULATORS } from '../types';
import type { LanguageCode } from '../types';
import { calculatorPath } from '../lib/router';

declare global {
  interface Window {
    googlefc?: { showRevocationMessage?: () => void };
  }
}

function openPrivacySettings() {
  if (typeof window !== 'undefined' && window.googlefc?.showRevocationMessage) {
    window.googlefc.showRevocationMessage();
  }
}

export function Footer({ lang }: { lang: LanguageCode }) {
  const { t } = useApp();

  const linkClass = 'text-start text-sm text-slate-500 transition hover:text-brand-600 dark:text-slate-400 dark:hover:text-brand-400';
  const p = (path: string) => (lang === 'ar' ? `/ar${path}` : path);

  return (
    <footer className="border-t border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-1">
            <div className="mb-2 text-lg font-bold text-slate-800 dark:text-white">{t.nav.brand}</div>
            <p className="text-sm text-slate-500 dark:text-slate-400">{t.footer.description}</p>
          </div>
          <div>
            <div className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">{t.footer.columns.calculators}</div>
            <div className="grid grid-cols-2 gap-1">
              {CALCULATORS.map((calc) => (
                <a
                  key={calc.id}
                  href={calculatorPath(calc.id, lang)}
                  className={linkClass}
                >
                  {t.calculators[calc.id].name}
                </a>
              ))}
            </div>
          </div>
          <div>
            <div className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">{t.footer.columns.pages}</div>
            <div className="flex flex-col gap-1">
              <a href={p('/blog')} className={linkClass}>{t.footer.links.blog}</a>
              <a href={p('/about')} className={linkClass}>{t.footer.links.about}</a>
              <a href={p('/contact')} className={linkClass}>{t.footer.links.contact}</a>
            </div>
          </div>
          <div>
            <div className="mb-3 text-sm font-semibold text-slate-700 dark:text-slate-200">{t.footer.columns.legal}</div>
            <div className="flex flex-col gap-1">
              <a href={p('/privacy')} className={linkClass}>{t.footer.links.privacy}</a>
              <a href={p('/terms')} className={linkClass}>{t.footer.links.terms}</a>
              <a href={p('/disclaimer')} className={linkClass}>{t.footer.links.disclaimer}</a>
              <button type="button" onClick={openPrivacySettings} className={`${linkClass} cursor-pointer text-start`}>
                {t.footer.links.privacySettings}
              </button>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-200 pt-4 text-center text-sm text-slate-500 dark:text-slate-400 dark:border-slate-700">
          &copy; {new Date().getFullYear()} {t.nav.brand}. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
