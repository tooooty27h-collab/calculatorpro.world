export type LanguageCode = 'en' | 'ar' | 'es' | 'fr' | 'de';

export interface LanguageMeta {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
  flag: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGES: LanguageMeta[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', flag: '🇬🇧', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', flag: '🇸🇦', dir: 'rtl' },
  { code: 'es', label: 'Spanish', nativeLabel: 'Español', flag: '🇪🇸', dir: 'ltr' },
  { code: 'fr', label: 'French', nativeLabel: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'de', label: 'German', nativeLabel: 'Deutsch', flag: '🇩🇪', dir: 'ltr' },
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
