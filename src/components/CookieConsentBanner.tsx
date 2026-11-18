import { useState, useEffect } from 'react';
import { useApp } from './AppContext';

const STORAGE_KEY = 'cookie-consent';

export function CookieConsentBanner() {
  const { t, dir } = useApp();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }
  }, []);

  const handleChoice = (choice: 'accepted' | 'declined') => {
    try {
      localStorage.setItem(STORAGE_KEY, choice);
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-slate-200 bg-white/95 backdrop-blur-sm shadow-lg dark:border-slate-700 dark:bg-slate-900/95"
      role="dialog"
      aria-label="Cookie consent"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:max-w-2xl">
          {t.cookie.message}{' '}
          <a
            href="/privacy"
            className="font-medium text-brand-600 underline underline-offset-2 transition hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
          >
            {t.cookie.privacyLink}
          </a>
        </p>
        <div className="flex shrink-0 flex-col gap-2 sm:flex-row">
          <button
            onClick={() => handleChoice('declined')}
            className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {t.cookie.decline}
          </button>
          <button
            onClick={() => handleChoice('accepted')}
            className="rounded-lg bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
          >
            {t.cookie.acceptAll}
          </button>
        </div>
      </div>
    </div>
  );
}
