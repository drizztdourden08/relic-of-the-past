/* @layer renderer-components @kind logic */
import type { NameFieldHint } from '@rotp/design/packs';
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { BaseHelp } from '../../behavior/names';

const baseHelpHint = (t: I18n['t'], { from, original }: BaseHelp): NameFieldHint => (
  from === 'empty'
    ? { tone: 'danger', text: t('language-names:issue.empty-or-menu') }
    : { tone: 'info', text: t('language-names:menu-only', { name: original }) }
);

export { baseHelpHint };
