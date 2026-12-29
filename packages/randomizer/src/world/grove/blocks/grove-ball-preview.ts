/* @layer shared-game @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { settingOfPlace } from '../../setting-pattern';
import type { BlockSetting } from '../../setting-pattern';
import type { GroveBallValues } from './grove-fields.type';
import { grovePricePreview } from './grove-price-preview';
import { groveText } from './grove-text';

const groveBallPreview = (setting: BlockSetting): readonly Text[] => {
  const { way, opens, lose, speed, faster, price, rupees } = settingOfPlace(setting, 'ball') as GroveBallValues;
  if (way === 'original') return [groveText('preview.none')];
  return [groveText('preview.opens', { opens }), groveText('preview.ball', { balls: lose + 1, speed, faster }), grovePricePreview('ball', price, rupees)];
};

export { groveBallPreview };
