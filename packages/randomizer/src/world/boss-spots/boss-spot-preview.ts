/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { DUNGEON_ITEM_CHOICES } from '../dungeon-items/dungeon-item-choices.constants';
import { optionText } from '../options/option-text';
import { SHARED_PLACE, settingOfPlace } from '../setting-pattern';
import { BOSS_SETTING_PLACES } from './boss-places.constants';
import type { BlockSetting } from '../setting-pattern';
import type { BossSpotSetting } from './boss-spots.type';

const namesOf = (refused: readonly string[]): string => DUNGEON_ITEM_CHOICES
  .filter(({ value }) => refused.includes(value))
  .map(({ label }) => optionText(label))
  .join(', ');

const bossSpotPreview = (setting: BlockSetting): readonly Text[] =>
  (setting.shared ? [SHARED_PLACE] : BOSS_SETTING_PLACES).map(({ id, label }) => {
    const { reward, refused } = settingOfPlace(setting, id) as BossSpotSetting;
    return msg('randomizer-world:block.boss-items.preview', {
      way: reward === 'shuffled' && refused.length === 0 ? 'any' : reward,
      get place() { return optionText(label); },
      get kinds() { return namesOf(refused); },
    });
  });

export { bossSpotPreview };
