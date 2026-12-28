/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { LanguageSetSummary } from '@rotp/languages';
import { languageLabel } from './language-label';

const setLabel = ({ id, name, origin }: Pick<LanguageSetSummary, 'id' | 'name' | 'origin'>, t: I18n['t']): string =>
  (origin === 'rom' ? languageLabel(id, t, name) : name);

export { setLabel };
