/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { settingOfPlace } from '../../setting-pattern';
import type { BlockSetting } from '../../setting-pattern';
import type { GroveBallValues } from './grove-fields.type';
import { groveSharedPreview } from './grove-shared-preview';
import { groveText } from './grove-text';

const groveBallPreview = (setting: BlockSetting): readonly Text[] => {
  const values = settingOfPlace(setting, 'grove-ball') as GroveBallValues;
  const { way, opens, lose, speed, faster } = values;
  if (way === 'original') return [groveText('preview.none')];
  return [msg('randomizer-world:block.grove.preview.opens', { opens }), msg('randomizer-world:block.grove.preview.ball', { balls: lose + 1, speed, faster }), ...groveSharedPreview('ball', values)];
};

export { groveBallPreview };
