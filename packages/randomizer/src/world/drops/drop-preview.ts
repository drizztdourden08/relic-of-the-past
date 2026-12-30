/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { SHARED_PLACE, settingOfPlace } from '../setting-pattern';
import { DROP_PLACES } from './drop-lists.constants';
import type { BlockSetting } from '../setting-pattern';
import type { DropFields, DropSetting } from './drops.type';

const oddsOf = ({ odds, chance: [from, to] }: DropSetting): string => {
  if (!odds) return 'original';
  return from === to ? 'one' : 'range';
};

const dropPreview = (setting: BlockSetting): readonly Text[] =>
  (setting.shared ? [SHARED_PLACE] : DROP_PLACES).map(({ id, label }) => {
    const place = settingOfPlace(setting as BlockSetting<DropFields>, id);
    const { way, chance: [from, to] } = place;
    return msg('randomizer-world:block.drops.preview', {
      way, from, to, odds: oddsOf(place), get place() { return optionText(label); },
    });
  });

export { dropPreview };
