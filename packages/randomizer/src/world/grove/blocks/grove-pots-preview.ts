/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { settingOfPlace } from '../../setting-pattern';
import type { BlockSetting } from '../../setting-pattern';
import type { GrovePotValues } from './grove-fields.type';
import { groveSharedPreview } from './grove-shared-preview';
import { groveText } from './grove-text';

const grovePotsPreview = (setting: BlockSetting): readonly Text[] => {
  const values = settingOfPlace(setting, 'grove-pots') as GrovePotValues;
  const { way, opens, pots, moves, pays } = values;
  if (way === 'original') return [groveText('preview.none')];
  return [
    msg('randomizer-world:block.grove.preview.opens', { opens }),
    msg('randomizer-world:block.grove.preview.pots', { from: pots[0], to: pots[1], first: moves[0], last: moves[1], pays }),
    ...groveSharedPreview('pots', values),
  ];
};

export { grovePotsPreview };
