import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { LanguageCode } from '../types';
import { translations } from '../i18n';
import type { Translation } from '../i18n/types';

interface AppContextValue {
  lang: LanguageCode;
  t: Translation;
  dir: 'ltr' | 'rtl';
  theme: 'light' | 'dark';
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children, lang }: { children: ReactNode; lang: LanguageCode }) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const dir: 'ltr' | 'rtl' = lang === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    setTheme(mq.matches ? 'dark' : 'light');
    const handler = (e: MediaQueryListEvent) => setTheme(e.matches ? 'dark' : 'light');
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const value: AppContextValue = {
    lang,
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
