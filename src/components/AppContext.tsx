import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { LanguageCode } from '../types';
import { LANGUAGES } from '../types';
import { translations } from '../i18n';
import type { Translation } from '../i18n/types';

interface AppContextValue {
  lang: LanguageCode;
  setLang: (lang: LanguageCode) => void;
  t: Translation;
  dir: 'ltr' | 'rtl';
  theme: 'light' | 'dark';
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<LanguageCode>(() => {
    try {
      const saved = localStorage.getItem('lang');
      if (saved && ['en', 'ar', 'es', 'fr', 'de'].includes(saved)) {
        return saved as LanguageCode;
      }
    } catch {}
    return 'ar';
  });
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    setTheme(mq.matches ? 'dark' : 'light');
    const handler = (e: MediaQueryListEvent) => setTheme(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const dir = LANGUAGES.find((l) => l.code === lang)?.dir ?? 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem('lang', lang);
    } catch {}
  }, [lang, dir]);

  const value: AppContextValue = {
    lang,
    setLang,
    t: translations[lang],
    dir,
    theme,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
