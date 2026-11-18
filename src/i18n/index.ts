import type { LanguageCode } from '../types';
import type { Translation } from './types';
import en from './en';
import ar from './ar';
import es from './es';
import fr from './fr';
import de from './de';

export const translations: Record<LanguageCode, Translation> = { en, ar, es, fr, de };

export type { Translation } from './types';
