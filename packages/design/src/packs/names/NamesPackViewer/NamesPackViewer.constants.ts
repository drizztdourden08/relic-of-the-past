/* @layer renderer-components @kind constants */
import type { LanguageFamily } from '@rotp/languages';

const FAMILY_LABELS: Record<LanguageFamily, string> = {
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  ja: '日本語',
};

const ROW_SHAPE = { icon: false, columns: 1 } as const;

export { FAMILY_LABELS, ROW_SHAPE };
