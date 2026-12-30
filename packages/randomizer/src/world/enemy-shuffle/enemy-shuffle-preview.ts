/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../options/option-text';
import { settingOfPlace } from '../setting-pattern';
import { areEnemiesOriginal } from './are-enemies-original';
import { ENEMY_AREAS, EVERYWHERE } from './enemy-areas.constants';
import type { BlockSetting } from '../setting-pattern';
import type { EnemyShuffleCommon, EnemyShuffleFields } from './enemy-shuffle.type';

const enemyShufflePreview = (setting: BlockSetting): readonly Text[] => {
  const held = setting as BlockSetting<EnemyShuffleFields, EnemyShuffleCommon>;
  const areas = (setting.shared ? [EVERYWHERE] : ENEMY_AREAS).map(({ id, label }) => {
    const { way, share: [from, to], room } = settingOfPlace(held, id);
    return msg('randomizer-world:block.enemies.preview', {
      way, from, to, room, same: from === to ? 'yes' : 'no', get place() { return optionText(label); },
    });
  });
  if (areEnemiesOriginal(setting)) return areas;
  return [...areas, held.common.keys ? msg('randomizer-world:block.enemies.preview.keys') : msg('randomizer-world:block.enemies.preview.keys-stay')];
};

export { enemyShufflePreview };
