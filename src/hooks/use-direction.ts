import { useTranslation } from 'react-i18next';
import { directionOf, isLanguage, DEFAULT_LANGUAGE } from '@/i18n';

export interface DirectionState {
  readonly language: string;
  readonly direction: 'rtl' | 'ltr';
  readonly isRTL: boolean;
}

export function useDirection(): DirectionState {
  const { i18n } = useTranslation();
  const raw = i18n.language;
  const language = isLanguage(raw) ? raw : DEFAULT_LANGUAGE;
  const direction = directionOf(language);
  return { language, direction, isRTL: direction === 'rtl' };
}
