export type LanguageCode = 'en' | 'ar';

export const LANGUAGES: { code: LanguageCode; nativeLabel: string; dir: 'ltr' | 'rtl' }[] = [
  { code: 'en', nativeLabel: 'English', dir: 'ltr' },
  { code: 'ar', nativeLabel: 'العربية', dir: 'rtl' },
];

export type CalculatorId =
  | 'age'
  | 'gpa'
  | 'bmi'
  | 'mortgage'
  | 'compound'
  | 'loan'
  | 'calories'
  | 'geometry';

export interface CalculatorMeta {
  id: CalculatorId;
  icon: string;
}

export const CALCULATORS: CalculatorMeta[] = [
  { id: 'age', icon: '📅' },
  { id: 'gpa', icon: '🎓' },
  { id: 'bmi', icon: '⚖️' },
  { id: 'mortgage', icon: '🏠' },
  { id: 'compound', icon: '📈' },
  { id: 'loan', icon: '💰' },
  { id: 'calories', icon: '🔥' },
  { id: 'geometry', icon: '📐' },
];
