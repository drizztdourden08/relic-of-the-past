/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { SHARED_PLACE, settingOfPlace } from '../setting-pattern';
import { MOST_KEYS_ASKED } from '../small-keys';
import { DUNGEON_KEY_SETTING_PLACES } from './dungeon-key-places.constants';
import type { BlockSetting } from '../setting-pattern';
import type { DungeonKeyPlaceSetting } from './dungeon-keys.type';

const wayOf = ({ small, start }: DungeonKeyPlaceSetting): string => {
  if (small === 'ring') return 'ring';
  if (start === 0) return 'keys';
  return start >= MOST_KEYS_ASKED ? 'all' : 'some';
};

const dungeonKeyPreview = (setting: BlockSetting): readonly Text[] => {
  const places = (setting.shared ? [SHARED_PLACE] : DUNGEON_KEY_SETTING_PLACES).map(({ id, label }) => {
    const place = settingOfPlace(setting, id) as DungeonKeyPlaceSetting;
    return msg('randomizer-world:block.dungeon-keys.preview', {
      way: wayOf(place), count: place.start, get place() { return optionText(label); },
    });
  });
  const { skeleton, big_skeleton: bigSkeleton } = setting.common;
  return [
    ...places,
    ...(skeleton === true ? [msg('randomizer-world:block.dungeon-keys.preview.skeleton')] : []),
    ...(bigSkeleton === true ? [msg('randomizer-world:block.dungeon-keys.preview.big-skeleton')] : []),
  ];
};

export { dungeonKeyPreview };
