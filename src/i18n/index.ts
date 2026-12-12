import type { LanguageCode } from '../types';
import type { Translation } from './types';
import en from './en';
import ar from './ar';

export const translations: Record<LanguageCode, Translation> = { en, ar };

export type { Translation } from './types';
