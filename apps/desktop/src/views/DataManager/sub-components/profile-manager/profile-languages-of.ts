/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { SelectableSet } from '@app/storage/languages-store/selectable-set.type';
import type { LanguageLock, ProfileLanguage } from '../profile-language.type';
import { setLabel } from '../set-label';
import type { ProfileLanguagesContext } from './profile-languages-of.type';

const lockOf = ({ script, lacksBaseFont }: SelectableSet, japaneseFont: boolean): LanguageLock | null => {
  if (script === 'japanese') return japaneseFont ? null : 'japanese-font';
  return lacksBaseFont ? 'base-font' : null;
};

const profileLanguagesOf = (
  sets: readonly SelectableSet[], { isInstalled, japaneseFont }: ProfileLanguagesContext, t: I18n['t'],
): ProfileLanguage[] => sets.map((set) => ({
  code: set.id,
  name: setLabel(set, t),
  base: set.base,
  source: isInstalled(set.id) ? 'hookshop' : set.origin,
  lock: lockOf(set, japaneseFont),
}));

export { profileLanguagesOf };
