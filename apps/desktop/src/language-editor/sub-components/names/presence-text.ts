/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { NamePresence } from '../../behavior/names';

const presenceText = (t: I18n['t'], presence: NamePresence): string | null => {
  if (presence === 'absent') return t('language-editor:names.absent');
  if (presence === 'menu-only') return t('language-editor:names.absent-menu');
  return presence === 'unlinked' ? t('language-editor:names.unlinked') : null;
};

export { presenceText };
