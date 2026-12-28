/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { languageLabel } from './language-label';
import type { ProfileLanguage } from './profile-language.type';

const languageLockReason = ({ lock, base }: ProfileLanguage, t: I18n['t']): string | null => {
  if (lock === null) return null;
  return lock === 'japanese-font'
    ? t('settings-controls:disabled.japanese-font')
    : t('errors:rom.fontMissing', { languages: [languageLabel(base, t)] });
};

export { languageLockReason };
