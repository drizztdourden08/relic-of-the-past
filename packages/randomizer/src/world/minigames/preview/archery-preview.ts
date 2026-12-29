/* @layer shared-game @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { optionText } from '../../options/option-text';
import type { BlockSetting } from '../../setting-pattern';
import { GOALS } from '../blocks/archery-goals.constants';
import type { ArcherySetting } from '../blocks/block-fields.type';
import { blockText } from '../blocks/block-text';
import { pricePreview } from './price-preview';

const archeryPreview = (setting: BlockSetting): readonly Text[] => {
  const values = setting.places['archery'] as ArcherySetting;
  const { way, goals, shots } = values;
  return [
    msg('randomizer-world:block.minigame.preview.archery', {
      way, shots, items: goals.length,
      get goals() { return GOALS.filter((goal) => goals.includes(goal)).map((goal) => optionText(blockText(`goal.${goal}`))).join(', '); },
    }),
    pricePreview(values),
  ];
};

export { archeryPreview };
