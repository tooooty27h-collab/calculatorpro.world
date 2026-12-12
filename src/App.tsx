import { useState, useEffect } from 'react';
import { AppProvider, useApp } from './components/AppContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { CALCULATORS } from './types';
import type { CalculatorId, LanguageCode } from './types';
import { AgeCalculator } from './components/calculators/AgeCalculator';
import { GPACalculator } from './components/calculators/GPACalculator';
import { BMICalculator } from './components/calculators/BMICalculator';
import { MortgageCalculator } from './components/calculators/MortgageCalculator';
import { CompoundCalculator } from './components/calculators/CompoundCalculator';
import { LoanCalculator } from './components/calculators/LoanCalculator';
import { CaloriesCalculator } from './components/calculators/CaloriesCalculator';
import { GeometryCalculator } from './components/calculators/GeometryCalculator';
import { BlogPage } from './components/pages/BlogPage';
import { BlogArticlePage } from './components/pages/BlogArticlePage';
import { BlogArticleContent } from './components/pages/BlogArticleContent';
import { LegalPage } from './components/pages/LegalPage';
import { ContactPage } from './components/pages/ContactPage';
import { getLegalContent, type LegalContentType } from './data/legalContent';
import { getArticleBySlug } from './data/blogArticles';
import {
  parsePath,
  routeToPath,
  getRouteMeta,
  getCalculatorArticleSlug,
  calculatorPath,
  type Route,
} from './lib/router';
import { setCanonical, cleanAddressBar } from './lib/seo';

function CalculatorView({ id, lang }: { id: CalculatorId; lang: LanguageCode }) {
  switch (id) {
    case 'age': return <AgeCalculator lang={lang} />;
    case 'gpa': return <GPACalculator lang={lang} />;
    case 'bmi': return <BMICalculator lang={lang} />;
    case 'mortgage': return <MortgageCalculator lang={lang} />;
    case 'compound': return <CompoundCalculator lang={lang} />;
    case 'loan': return <LoanCalculator lang={lang} />;
    case 'calories': return <CaloriesCalculator lang={lang} />;
    case 'geometry': return <GeometryCalculator lang={lang} />;
  }
}

function HomeView({ lang }: { lang: LanguageCode }) {
  const { t } = useApp();

  return (
    <div className="animate-fade-in">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 via-brand-700 to-brand-900 px-6 py-16 text-center text-white sm:px-12 sm:py-20">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)', backgroundSize: '24px 24px' }} />
        <div className="relative">
          <h1 className="text-3xl font-bold sm:text-5xl">{t.hero.title}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-brand-50 sm:text-lg">{t.hero.subtitle}</p>
          <a
            href={calculatorPath('age', lang)}
            className="mt-8 inline-block rounded-xl bg-white px-8 py-3 font-semibold text-brand-700 shadow-lg transition hover:bg-brand-50"
          >
            {t.hero.cta}
          </a>
        </div>
      </section>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {CALCULATORS.map((calc) => (
          <a
            key={calc.id}
            href={calculatorPath(calc.id, lang)}
            className="group rounded-2xl border border-slate-200 bg-white p-6 text-start transition hover:border-brand-400 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800 dark:hover:border-brand-500"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-2xl transition group-hover:bg-brand-100 dark:bg-brand-900/30 dark:group-hover:bg-brand-900/50">
              {calc.icon}
            </div>
            <h2 className="text-lg font-bold text-slate-800 dark:text-white">{t.calculators[calc.id].name}</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t.calculators[calc.id].shortDesc}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

function CalculatorPage({ id, lang }: { id: CalculatorId; lang: LanguageCode }) {
  const articleSlug = getCalculatorArticleSlug(id);
  const article = getArticleBySlug(articleSlug, lang);

  return (
    <div className="animate-fade-in">
      <CalculatorView id={id} lang={lang} />
      {article && <BlogArticleContent article={article} lang={lang} />}
    </div>
  );
}

function AppContent() {
  const { theme } = useApp();
  const [route, setRoute] = useState<Route>(() =>
    parsePath(
      typeof window !== 'undefined'
        ? (window as unknown as { __INITIAL_PATH__?: string }).__INITIAL_PATH__ ?? window.location.pathname
        : (globalThis as unknown as { __SSR_PATH__?: string }).__SSR_PATH__ ?? '/',
    ),
  );

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement)?.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#') || href.startsWith('blob:')) return;
      if (anchor.hasAttribute('download') || anchor.target === '_blank') return;
      const url = new URL(anchor.href, window.location.origin);
      if (url.origin !== window.location.origin) return;
      e.preventDefault();
      window.history.pushState({}, '', url.pathname);
      setRoute(parsePath(url.pathname));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  useEffect(() => {
    cleanAddressBar();
    setCanonical(window.location.pathname, window.location.search);
  }, []);

  useEffect(() => {
    const meta = getRouteMeta(route);
    document.title = meta.title;
    setCanonical(window.location.pathname);

    let descTag = document.querySelector('meta[name="description"]');
    if (!descTag) {
      descTag = document.createElement('meta');
      descTag.setAttribute('name', 'description');
      document.head.appendChild(descTag);
    }
    descTag.setAttribute('content', meta.description);
  }, [route]);

  const activeRoutePath = routeToPath(route);
  const lang = route.lang;

  let content: React.ReactNode;
  if (route.name === 'calculator') {
    content = <CalculatorPage id={route.id} lang={lang} />;
  } else if (route.name === 'blog') {
    content = <BlogPage lang={lang} />;
  } else if (route.name === 'blog-article') {
    const article = getArticleBySlug(route.slug, lang);
    content = article ? <BlogArticlePage article={article} lang={lang} /> : <NotFoundPage lang={lang} />;
  } else if (route.name === 'privacy') {
    content = <LegalPage content={getLegalContent('privacyPolicy' as LegalContentType, lang)} lang={lang} />;
  } else if (route.name === 'terms') {
    content = <LegalPage content={getLegalContent('termsOfService' as LegalContentType, lang)} lang={lang} />;
  } else if (route.name === 'about') {
    content = <LegalPage content={getLegalContent('aboutUs' as LegalContentType, lang)} lang={lang} />;
  } else if (route.name === 'disclaimer') {
    content = <LegalPage content={getLegalContent('disclaimer' as LegalContentType, lang)} lang={lang} />;
  } else if (route.name === 'contact') {
    content = <ContactPage lang={lang} />;
  } else {
    content = <HomeView lang={lang} />;
  }

  const togglePath = activeRoutePath.replace(/^\/ar/, '') || '/';

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 dark:bg-slate-950">
      <Navbar activeRoute={activeRoutePath} lang={lang} togglePath={togglePath} />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {content}
      </main>
      <Footer lang={lang} />
    </div>
  );
}

export default function App() {
  return (
    <AppInner />
  );
}

function AppInner() {
  const [initialRoute] = useState<Route>(() =>
    parsePath(
      typeof window !== 'undefined'
        ? window.location.pathname
        : (globalThis as unknown as { __SSR_PATH__?: string }).__SSR_PATH__ ?? '/',
    ),
  );
  return (
    <AppProvider lang={initialRoute.lang}>
      <AppContent />
    </AppProvider>
  );
}
