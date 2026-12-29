/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { DUNGEON_ITEM_CHOICES } from '../dungeon-items/dungeon-item-choices.constants';
import { optionText } from '../options/option-text';
import { SHARED_PLACE, settingOfPlace } from '../setting-pattern';
import type { BlockSetting } from '../setting-pattern';
import type { ElsewhereSetting } from './elsewhere.type';

const elsewherePreview = (setting: BlockSetting): readonly Text[] => (setting.shared
  ? [msg('randomizer-world:block.elsewhere.preview.all', { share: (settingOfPlace(setting, SHARED_PLACE.id) as ElsewhereSetting).share })]
  : DUNGEON_ITEM_CHOICES.map(({ value, label }) => msg('randomizer-world:block.elsewhere.preview.kind', {
    share: (settingOfPlace(setting, value) as ElsewhereSetting).share, get kind() { return optionText(label); },
  })));

export { elsewherePreview };
