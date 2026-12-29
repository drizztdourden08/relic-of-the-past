/* @layer shared-game @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { settingOfPlace } from '../../setting-pattern';
import type { BlockSetting } from '../../setting-pattern';
import type { GrovePotValues } from './grove-fields.type';
import { grovePricePreview } from './grove-price-preview';
import { groveText } from './grove-text';

const grovePotsPreview = (setting: BlockSetting): readonly Text[] => {
  const { way, opens, pots, moves, pays, price, rupees } = settingOfPlace(setting, 'pots') as GrovePotValues;
  if (way === 'original') return [groveText('preview.none')];
  return [
    groveText('preview.opens', { opens }),
    groveText('preview.pots', { from: pots[0], to: pots[1], first: moves[0], last: moves[1], pays }),
    grovePricePreview('pots', price, rupees),
  ];
};

export { grovePotsPreview };
