import type { LanguageCode, CalculatorId } from '../types';

export interface Translation {
  nav: {
    brand: string;
    tagline: string;
  };
  hero: {
    title: string;
    subtitle: string;
    cta: string;
  };
  languageSwitcher: {
    label: string;
  };
  cookie: {
    message: string;
    acceptAll: string;
    decline: string;
    privacyLink: string;
  };
  footer: {
    rights: string;
    description: string;
    columns: { calculators: string; pages: string; legal: string };
    links: {
      home: string;
      about: string;
      privacy: string;
      contact: string;
      terms: string;
      disclaimer: string;
      blog: string;
      privacySettings: string;
    };
  };
  pages: {
    blogTitle: string;
    blogSubtitle: string;
    backToBlog: string;
    readMore: string;
    faqTitle: string;
    contactTitle: string;
    contactSubtitle: string;
    lastUpdated: string;
  };
  calculators: Record<CalculatorId, {
    name: string;
    shortDesc: string;
    description: string;
  }>;
  age: {
    title: string;
    birthDate: string;
    targetDate: string;
    calculate: string;
    results: {
      age: string;
      years: string;
      months: string;
      days: string;
      totalDays: string;
      totalWeeks: string;
      totalMonths: string;
      birthWeekday: string;
      daysToBirthday: string;
      zodiacSign: string;
      zodiacSymbol: string;
    };
    hijriConverter: {
      title: string;
      fromGregorian: string;
      fromHijri: string;
      gregorianDate: string;
      hijriDate: string;
      result: string;
      convert: string;
    };
    zodiacs: [string, string, string, string, string, string, string, string, string, string, string, string];
    weekdays: [string, string, string, string, string, string, string];
  };
  gpa: {
    title: string;
    courseName: string;
    credits: string;
    grade: string;
    addCourse: string;
    removeCourse: string;
    semesterGPA: string;
    cumulativeGPA: string;
    totalCredits: string;
    emptyState: string;
    gradeScale: string;
    grades: Record<string, string>;
  };
  bmi: {
    title: string;
    unitSystem: string;
    metric: string;
    imperial: string;
    height: string;
    weight: string;
    feet: string;
    inches: string;
    lbs: string;
    cm: string;
    kg: string;
    calculate: string;
    yourBMI: string;
    classification: string;
    idealWeight: string;
    classifications: {
      underweight: string;
      normal: string;
      overweight: string;
      obese: string;
    };
  };
  mortgage: {
    title: string;
    propertyPrice: string;
    downPayment: string;
    interestRate: string;
    loanTerm: string;
    years: string;
    calculate: string;
    monthlyPayment: string;
    totalInterest: string;
    totalPaid: string;
    loanAmount: string;
    amortization: string;
    month: string;
    principal: string;
    interest: string;
    balance: string;
    payment: string;
  };
  compound: {
    title: string;
    initialInvestment: string;
    monthlyContribution: string;
    annualRate: string;
    years: string;
    calculate: string;
    futureValue: string;
    totalContributions: string;
    totalInterest: string;
    growthChart: string;
    year: string;
    balance: string;
  };
  loan: {
    title: string;
    loanAmount: string;
    interestRate: string;
    loanTerm: string;
    months: string;
    years: string;
    calculate: string;
    monthlyPayment: string;
    totalPayment: string;
    totalInterest: string;
    breakdown: string;
  };
  calories: {
    title: string;
    gender: string;
    male: string;
    female: string;
    age: string;
    weight: string;
    height: string;
    activityLevel: string;
    goal: string;
    calculate: string;
    dailyCalories: string;
    bmr: string;
    tdee: string;
    protein: string;
    carbs: string;
    fats: string;
    activityLevels: {
      sedentary: string;
      light: string;
      moderate: string;
      active: string;
      veryActive: string;
    };
    goals: {
      lose: string;
      maintain: string;
      gain: string;
    };
  };
  geometry: {
    title: string;
    selectShape: string;
    rectangle: string;
    triangle: string;
    circle: string;
    trapezoid: string;
    parallelogram: string;
    square: string;
    calculate: string;
    area: string;
    perimeter: string;
    length: string;
    width: string;
    base: string;
    height: string;
    radius: string;
    side: string;
    sideA: string;
    sideB: string;
  };
  seoGuides: Record<CalculatorId, string>;
}
