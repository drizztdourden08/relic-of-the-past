/* @layer renderer-components @kind constants */
import type { ListItemShape } from '@drizztdourden08/tessera/composites';
import type { LanguageFamily } from '@rotp/languages';

const FAMILY_LABELS: Record<LanguageFamily, string> = {
  en: 'English',
  de: 'Deutsch',
  fr: 'Français',
  ja: '日本語',
};

const ROW_SHAPE: ListItemShape = { icon: false, columns: 1, action: false };

export { FAMILY_LABELS, ROW_SHAPE };
