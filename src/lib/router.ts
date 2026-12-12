import type { CalculatorId } from '../types';

export type Route =
  | { name: 'home' }
  | { name: 'calculator'; id: CalculatorId }
  | { name: 'blog' }
  | { name: 'blog-article'; slug: string }
  | { name: 'privacy' }
  | { name: 'terms' }
  | { name: 'about' }
  | { name: 'disclaimer' }
  | { name: 'contact' };

const CALCULATOR_ROUTES: Record<string, CalculatorId> = {
  'age-calculator': 'age',
  'gpa-calculator': 'gpa',
  'bmi-calculator': 'bmi',
  'mortgage-calculator': 'mortgage',
  'compound-interest-calculator': 'compound',
  'loan-calculator': 'loan',
  'calorie-calculator': 'calories',
  'area-calculator': 'geometry',
};

const CALCULATOR_PATHS: Record<CalculatorId, string> = {
  age: 'age-calculator',
  gpa: 'gpa-calculator',
  bmi: 'bmi-calculator',
  mortgage: 'mortgage-calculator',
  compound: 'compound-interest-calculator',
  loan: 'loan-calculator',
  calories: 'calorie-calculator',
  geometry: 'area-calculator',
};

export function calculatorPath(id: CalculatorId): string {
  return `/${CALCULATOR_PATHS[id]}`;
}

export function parsePath(pathname: string): Route {
  const clean = pathname.replace(/^\//, '').replace(/\/$/, '');
  if (!clean) return { name: 'home' };

  if (clean === 'blog' || clean === 'blog/') return { name: 'blog' };
  if (clean === 'privacy') return { name: 'privacy' };
  if (clean === 'terms') return { name: 'terms' };
  if (clean === 'about') return { name: 'about' };
  if (clean === 'disclaimer') return { name: 'disclaimer' };
  if (clean === 'contact') return { name: 'contact' };

  if (clean.startsWith('blog/')) {
    const slug = clean.slice('blog/'.length).replace(/\.html$/, '');
    if (slug) return { name: 'blog-article', slug };
    return { name: 'blog' };
  }

  if (CALCULATOR_ROUTES[clean]) {
    return { name: 'calculator', id: CALCULATOR_ROUTES[clean] };
  }

  return { name: 'home' };
}

export function routeToPath(route: Route): string {
  switch (route.name) {
    case 'home': return '/';
    case 'blog': return '/blog';
    case 'blog-article': return `/blog/${route.slug}`;
    case 'privacy': return '/privacy';
    case 'terms': return '/terms';
    case 'about': return '/about';
    case 'disclaimer': return '/disclaimer';
    case 'contact': return '/contact';
    case 'calculator': return `/${CALCULATOR_PATHS[route.id]}`;
  }
}

export function navigate(route: Route): void {
  const path = routeToPath(route);
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
}

export interface PageMeta {
  title: string;
  description: string;
}

const PAGE_META: Record<string, PageMeta> = {
  home: {
    title: 'Calculator Pro — Free Professional Online Calculators',
    description: 'Eight free professional calculators: age, GPA, BMI, mortgage, compound interest, loan, calories, and geometry. Multi-language support, accurate results, no signup required.',
  },
  blog: {
    title: 'Educational Blog — Calculator Pro',
    description: 'In-depth articles on mathematics, personal finance, health, nutrition, and calculation tools to enhance your knowledge and decision-making.',
  },
  privacy: {
    title: 'Privacy Policy — Calculator Pro',
    description: 'How Calculator Pro collects, uses, and protects your data. Includes information about Google AdSense, third-party cookies, and your privacy rights.',
  },
  terms: {
    title: 'Terms of Service — Calculator Pro',
    description: 'Terms and conditions for using Calculator Pro free online calculation tools. Usage guidelines, disclaimers, and limitations of liability.',
  },
  about: {
    title: 'About Us — Calculator Pro',
    description: 'Learn about Calculator Pro, our mission to provide free professional calculation tools in multiple languages, and our commitment to quality.',
  },
  disclaimer: {
    title: 'Disclaimer — Calculator Pro',
    description: 'Calculator Pro tools and content are for informational purposes only and are not medical, financial, or legal advice. Learn about the limitations of our calculators.',
  },
  contact: {
    title: 'Contact Us — Calculator Pro',
    description: 'Get in touch with the Calculator Pro team for questions, suggestions, bug reports, or feedback about our free online calculators.',
  },
};

const CALCULATOR_META: Record<CalculatorId, PageMeta> = {
  age: {
    title: 'Age Calculator — Calculate Exact Age & Hijri-Gregorian Conversion',
    description: 'Free online age calculator. Calculate exact age in years, months, and days. Convert between Hijri and Gregorian calendars, find your zodiac sign, and count days to your next birthday.',
  },
  gpa: {
    title: 'GPA Calculator — Calculate Semester & Cumulative GPA',
    description: 'Free online GPA calculator. Input courses, credit hours, and letter grades to compute your semester and cumulative GPA in real time on the 4.0 scale.',
  },
  bmi: {
    title: 'BMI Calculator — Calculate Body Mass Index & Ideal Weight',
    description: 'Free online BMI calculator with metric and imperial units. Get your body mass index, weight classification, and ideal weight range with a visual color-coded gauge.',
  },
  mortgage: {
    title: 'Mortgage Calculator — Monthly Payment & Amortization Schedule',
    description: 'Free online mortgage calculator. Enter property price, down payment, interest rate, and loan term to get monthly payments, total interest, and a full amortization schedule.',
  },
  compound: {
    title: 'Compound Interest Calculator — Project Future Investment Growth',
    description: 'Free online compound interest calculator. Input initial investment, monthly contributions, interest rate, and time horizon to project your future wealth growth.',
  },
  loan: {
    title: 'Loan Calculator — EMI, Monthly Payment & Total Interest',
    description: 'Free online loan calculator. Enter loan amount, interest rate, and term to calculate your monthly EMI, total payment, and total interest with a complete breakdown.',
  },
  calories: {
    title: 'Calorie & Macro Calculator — Daily Nutrition Needs',
    description: 'Free online calorie calculator. Determine your daily caloric needs based on activity level and weight goals, with a macronutrient breakdown for protein, carbs, and fats.',
  },
  geometry: {
    title: 'Area & Geometry Calculator — Shapes, Perimeter & Area',
    description: 'Free online geometry calculator. Calculate area and perimeter for rectangles, triangles, circles, trapezoids, parallelograms, and squares with step-by-step formulas.',
  },
};

const CALCULATOR_ARTICLE_MAP: Record<CalculatorId, string> = {
  age: 'math-in-everyday-life',
  gpa: 'gpa-tracking-strategies',
  bmi: 'bmi-and-healthy-weight',
  mortgage: 'mortgage-payments-explained',
  compound: 'understanding-compound-interest',
  loan: 'loan-payoff-strategies',
  calories: 'macro-nutrition-guide',
  geometry: 'home-renovation-math',
};

export function getRouteMeta(route: Route): PageMeta {
  if (route.name === 'calculator') return CALCULATOR_META[route.id];
  if (route.name === 'blog-article') return { title: 'Blog Article — Calculator Pro', description: 'Educational article from Calculator Pro.' };
  return PAGE_META[route.name] ?? PAGE_META.home;
}

export function getCalculatorArticleSlug(id: CalculatorId): string {
  return CALCULATOR_ARTICLE_MAP[id];
}
