import type { CalculatorId, LanguageCode } from '../types';

export type { LanguageCode };

export type Route =
  | { name: 'home'; lang: LanguageCode }
  | { name: 'calculator'; id: CalculatorId; lang: LanguageCode }
  | { name: 'blog'; lang: LanguageCode }
  | { name: 'blog-article'; slug: string; lang: LanguageCode }
  | { name: 'privacy'; lang: LanguageCode }
  | { name: 'terms'; lang: LanguageCode }
  | { name: 'about'; lang: LanguageCode }
  | { name: 'disclaimer'; lang: LanguageCode }
  | { name: 'contact'; lang: LanguageCode }
  | { name: 'not-found'; lang: LanguageCode };

export function isArabic(pathname: string): boolean {
  return pathname === '/ar' || pathname.startsWith('/ar/');
}

export function parseLang(pathname: string): LanguageCode {
  return isArabic(pathname) ? 'ar' : 'en';
}

// Strip the /ar prefix so route parsing is language-agnostic.
function stripLang(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  if (isArabic(clean)) return clean.slice(3) || '/';
  return clean || '/';
}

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

export function parsePath(pathname: string): Route {
  const lang = parseLang(pathname);
  const clean = stripLang(pathname).replace(/^\//, '').replace(/\/$/, '');

  if (!clean) return { name: 'home', lang };
  if (clean === 'blog') return { name: 'blog', lang };
  if (clean === 'privacy') return { name: 'privacy', lang };
  if (clean === 'terms') return { name: 'terms', lang };
  if (clean === 'about') return { name: 'about', lang };
  if (clean === 'disclaimer') return { name: 'disclaimer', lang };
  if (clean === 'contact') return { name: 'contact', lang };

  if (clean.startsWith('blog/')) {
    const slug = clean.slice('blog/'.length).replace(/\.html$/, '').replace(/\/$/, '');
    if (slug) return { name: 'blog-article', slug, lang };
    return { name: 'blog', lang };
  }

  if (CALCULATOR_ROUTES[clean]) return { name: 'calculator', id: CALCULATOR_ROUTES[clean], lang };

  return { name: 'not-found', lang };
}

export function calculatorPath(id: CalculatorId, lang: LanguageCode = 'en'): string {
  const prefix = lang === 'ar' ? '/ar' : '';
  return `${prefix}/${CALCULATOR_PATHS[id]}`;
}

export function routeToPath(route: Route): string {
  const prefix = route.lang === 'ar' ? '/ar' : '';
  switch (route.name) {
    case 'home': return route.lang === 'ar' ? '/ar' : '/';
    case 'blog': return `${prefix}/blog`;
    case 'blog-article': return `${prefix}/blog/${route.slug}`;
    case 'privacy': return `${prefix}/privacy`;
    case 'terms': return `${prefix}/terms`;
    case 'about': return `${prefix}/about`;
    case 'disclaimer': return `${prefix}/disclaimer`;
    case 'contact': return `${prefix}/contact`;
    case 'calculator': return calculatorPath(route.id, route.lang);
    case 'not-found': return `${prefix}/404`;
  }
}

export function routeToCanonical(route: Route): string {
  switch (route.name) {
    case 'home': return route.lang === 'ar' ? '/ar/' : '/';
    case 'blog': return `${route.lang === 'ar' ? '/ar' : ''}/blog/`;
    case 'blog-article': return `${route.lang === 'ar' ? '/ar' : ''}/blog/${route.slug}`;
    case 'privacy': return `${route.lang === 'ar' ? '/ar' : ''}/privacy`;
    case 'terms': return `${route.lang === 'ar' ? '/ar' : ''}/terms`;
    case 'about': return `${route.lang === 'ar' ? '/ar' : ''}/about`;
    case 'disclaimer': return `${route.lang === 'ar' ? '/ar' : ''}/disclaimer`;
    case 'contact': return `${route.lang === 'ar' ? '/ar' : ''}/contact`;
    case 'calculator': return calculatorPath(route.id, route.lang);
    case 'not-found': return `${route.lang === 'ar' ? '/ar' : ''}/404`;
  }
}

export interface PageMeta {
  title: string;
  description: string;
}

const PAGE_META: Record<Exclude<Route['name'], 'calculator' | 'blog-article'>, Record<LanguageCode, PageMeta>> = {  home: {
    en: {
      title: 'Calculator Pro — Free Professional Online Calculators',
      description: 'Eight free professional calculators: age, GPA, BMI, mortgage, compound interest, loan, calories, and geometry. Accurate results, no signup required.',
    },
    ar: {
      title: 'حاسبة برو — حواسب احترافية مجانية',
      description: 'ثماني حواسب احترافية مجانية: العمر، المعدل التراكمي، كتلة الجسم، الرهن العقاري، الفائدة المركبة، القروض، السعرات، والأشكال الهندسية.',
    },
  },
  blog: {
    en: {
      title: 'Educational Blog — Calculator Pro',
      description: 'In-depth articles on mathematics, personal finance, and health with worked examples and practical tips from the Calculator Pro editorial team.',
    },
    ar: {
      title: 'المدونة التعليمية — حاسبة برو',
      description: 'مقالات معمقة عن الرياضيات والتمويل الشخصي والصحة مع أمثلة عملية ونصائح مفيدة من فريق تحرير حاسبة برو.',
    },
  },
  privacy: {
    en: {
      title: 'Privacy Policy — Calculator Pro',
      description: 'How Calculator Pro collects, uses, and protects your data, including Google AdSense cookies and how to opt out of personalized ads.',
    },
    ar: {
      title: 'سياسة الخصوصية — حاسبة برو',
      description: 'كيف يجمع Calculator Pro بياناتك ويستخدمها ويحميها، بما في ذلك ملفات إعلانات Google AdSense وكيفية إلغاء الإعلانات المخصصة.',
    },
  },
  terms: {
    en: {
      title: 'Terms of Service — Calculator Pro',
      description: 'Terms and conditions for using Calculator Pro free online calculation tools. Usage guidelines, disclaimers, and limitations of liability.',
    },
    ar: {
      title: 'شروط الاستخدام — حاسبة برو',
      description: 'الشروط والأحكام الخاصة باستخدام أدوات الحساب المجانية من حاسبة برو. إرشادات الاستخدام وإخلاء المسؤولية وحدود المسؤولية.',
    },
  },
  about: {
    en: {
      title: 'About Us — Calculator Pro',
      description: 'Learn about Calculator Pro, who runs the site, how our calculators are built and tested, and where our formulas come from.',
    },
    ar: {
      title: 'من نحن — حاسبة برو',
      description: 'تعرّف على حاسبة برو، من يشغل الموقع، كيف تُبنى حواسبنا وتُختبر، ومصادر الصيغ الرياضية المستخدمة.',
    },
  },
  disclaimer: {
    en: {
      title: 'Disclaimer — Calculator Pro',
      description: 'Calculator Pro tools are for general information only and are not medical, financial, or academic advice. Results are estimates.',
    },
    ar: {
      title: 'إخلاء مسؤولية — حاسبة برو',
      description: 'أدوات حاسبة برو للمعلومات العامة فقط وليست نصيحة طبية أو مالية أو أكاديمية. النتائج تقديرات.',
    },
  },
  contact: {
    en: {
      title: 'Contact Us — Calculator Pro',
      description: 'Get in touch with the Calculator Pro team by email at contact@calculatorpro.world or through our contact form.',
    },
    ar: {
      title: 'اتصل بنا — حاسبة برو',
      description: 'تواصل مع فريق حاسبة برو عبر البريد الإلكتروني contact@calculatorpro.world أو من خلال نموذج الاتصال.',
    },
  },
  'not-found': {
    en: {
      title: 'Page Not Found — Calculator Pro',
      description: 'The page you are looking for does not exist. Explore our free online calculators for age, GPA, BMI, mortgage, loans, calories, and more.',
    },
    ar: {
      title: 'الصفحة غير موجودة — حاسبة برو',
      description: 'الصفحة التي تبحث عنها غير موجودة. استكشف حواسبنا المجانية للعمر والمعدل التراكمي وكتلة الجسم والرهن العقاري والقروض والسعرات.',
    },
  },
};

const CALCULATOR_META: Record<CalculatorId, Record<LanguageCode, PageMeta>> = {
  age: {
    en: {
      title: 'Age Calculator — Exact Age in Years, Months, Days',
      description: 'Free age calculator: exact age in years, months, and days, Hijri-Gregorian conversion, zodiac sign, and days until your next birthday.',
    },
    ar: {
      title: 'حاسبة العمر — العمر بالسنوات والأشهر والأيام',
      description: 'حاسبة عمر مجانية: العمر بدقة بالسنوات والأشهر والأيام، تحويل هجري ميلادي، البرج الفلكي، والأيام حتى عيد ميلادك القادم.',
    },
  },
  gpa: {
    en: {
      title: 'GPA Calculator — Semester & Cumulative GPA',
      description: 'Free GPA calculator: enter courses, credit hours, and letter grades to compute semester and cumulative GPA on the 4.0 scale instantly.',
    },
    ar: {
      title: 'حاسبة المعدل التراكمي — الفصلي والتراكمي',
      description: 'حاسبة معدل تراكمي مجانية: أدخل المواد والساعات المعتمدة والدرجات لحساب المعدل الفصلي والتراكمي على مقياس 4.0 فوراً.',
    },
  },
  bmi: {
    en: {
      title: 'BMI Calculator — Body Mass Index & Ideal Weight',
      description: 'Free BMI calculator with metric and imperial units: body mass index, weight classification, and your ideal weight range with a visual gauge.',
    },
    ar: {
      title: 'حاسبة كتلة الجسم — BMI والوزن المثالي',
      description: 'حاسبة كتلة جسم مجانية بالوحدات المترية والإمبراطورية: مؤشر كتلة الجسم وتصنيف الوزن ونطاق وزنك المثالي مع مقياس مرئي.',
    },
  },
  mortgage: {
    en: {
      title: 'Mortgage Calculator — Monthly Payment & Amortization',
      description: 'Free mortgage calculator: enter price, down payment, rate, and term to get monthly payments, total interest, and a full amortization schedule.',
    },
    ar: {
      title: 'حاسبة الرهن العقاري — القسط الشهري والإطفاء',
      description: 'حاسبة رهن عقاري مجانية: أدخل السعر والدفعة المقدمة والفائدة والمدة لتحصل على القسط الشهري وإجمالي الفائدة وجدول إطفاء كامل.',
    },
  },
  compound: {
    en: {
      title: 'Compound Interest Calculator — Investment Growth',
      description: 'Free compound interest calculator: project future value from an initial deposit, monthly contributions, interest rate, and time horizon.',
    },
    ar: {
      title: 'حاسبة الفائدة المركبة — نمو الاستثمار',
      description: 'حاسبة فائدة مركبة مجانية: احسب القيمة المستقبلية لاستثمارك من الإيداع الأولي والمساهمات الشهرية وسعر الفائدة ومدة الاستثمار.',
    },
  },
  loan: {
    en: {
      title: 'Loan Calculator — EMI, Monthly Payment & Interest',
      description: 'Free loan calculator: enter amount, rate, and term to calculate your monthly EMI, total payment, and total interest with a full breakdown.',
    },
    ar: {
      title: 'حاسبة القروض — القسط الشهري والفائدة',
      description: 'حاسبة قروض مجانية: أدخل المبلغ والفائدة والمدة لحساب القسط الشهري وإجمالي الدفع وإجمالي الفائدة مع تفصيل كامل.',
    },
  },
  calories: {
    en: {
      title: 'Calorie Calculator — Daily Needs & Macro Split',
      description: 'Free calorie calculator using the Mifflin-St Jeor equation: daily caloric needs, TDEE, and a protein, carb, and fat breakdown in grams.',
    },
    ar: {
      title: 'حاسبة السعرات الحرارية — احتياجك اليومي',
      description: 'حاسبة سعرات مجانية بمعادلة ميفلين-سان جيور: احتياجك اليومي من السعرات وTDEE وتوزيع البروتين والكربوهيدرات والدهون بالغرام.',
    },
  },
  geometry: {
    en: {
      title: 'Area Calculator — Shapes, Perimeter & Area',
      description: 'Free area calculator for rectangles, triangles, circles, trapezoids, parallelograms, and squares with step-by-step formulas and instant results.',
    },
    ar: {
      title: 'حاسبة المساحة — الأشكال والمحيط والمساحة',
      description: 'حاسبة مساحة مجانية للمستطيل والمثلث والدائرة وشبه المنحرف ومتوازي الأضلاع والمربع مع صيغ خطوة بخطوة ونتائج فورية.',
    },
  },
};

export function getRouteMeta(route: Route): PageMeta {
  if (route.name === 'calculator') return CALCULATOR_META[route.id][route.lang];
  if (route.name === 'blog-article') {
    const suffix = route.lang === 'ar' ? ' — حاسبة برو' : ' — Calculator Pro';
    return { title: `${route.slug}${suffix}`, description: PAGE_META.blog[route.lang].description };
  }
  return PAGE_META[route.name][route.lang];
}

export function getCalculatorArticleSlug(id: CalculatorId): string {
  const map: Record<CalculatorId, string> = {
    age: 'math-in-everyday-life',
    gpa: 'gpa-tracking-strategies',
    bmi: 'bmi-and-healthy-weight',
    mortgage: 'mortgage-payments-explained',
    compound: 'understanding-compound-interest',
    loan: 'loan-payoff-strategies',
    calories: 'macro-nutrition-guide',
    geometry: 'home-renovation-math',
  };
  return map[id];
}

export function canonicalUrlForRoute(route: Route): string {
  return `https://calculatorpro.world${routeToCanonical(route)}`;
}
