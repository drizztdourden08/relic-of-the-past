/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { LANGUAGE_NAMES } from '@rotp/languages';
import type { PackCoverage } from '@rotp/languages';
import { languageLabel } from '../../../language-label';

const layerMeta = (coverage: PackCoverage | undefined, setBase: string | null, t: I18n['t']): string => {
  if (!coverage) return t('data-manager:name-layers.pack-missing');
  const { language, count, found } = coverage;
  if (language !== null) return t('data-manager:name-layers.pack-meta', { count, found });
  const base = setBase ?? '';
  return t('data-manager:name-layers.pack-no-language', { language: languageLabel(base, t, LANGUAGE_NAMES.get(base) ?? base) });
};

export { layerMeta };
