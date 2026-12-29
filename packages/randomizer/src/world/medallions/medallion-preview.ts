/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { settingOfPlace } from '../setting-pattern';
import { MEDALLION_CHOICES } from './medallion-choices.constants';
import { MEDALLION_PLACES } from './medallion-places.constants';
import type { BlockSetting } from '../setting-pattern';
import type { MedallionPlaceSetting } from './medallion-block.type';

const namesOf = (medallions: readonly string[]): string => MEDALLION_CHOICES
  .filter(({ value }) => medallions.includes(value))
  .map(({ label }) => optionText(label))
  .join(', ');

const medallionPreview = (setting: BlockSetting): readonly Text[] => MEDALLION_PLACES.map(({ id, label }) => {
  const { way, which, drawn } = settingOfPlace(setting, id) as MedallionPlaceSetting;
  return msg('randomizer-world:block.medallions.preview', {
    way,
    get place() { return optionText(label); },
    get medallions() { return namesOf(way === 'chosen' ? [which] : drawn); },
  });
});

export { medallionPreview };
