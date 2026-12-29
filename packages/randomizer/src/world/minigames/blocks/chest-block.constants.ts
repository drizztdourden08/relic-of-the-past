/* @layer shared-game @kind constants */
import { ORIGINAL_PRESET } from '../../setting-blocks/setting-words.constants';
import type { SettingBlock } from '../../setting-pattern';
import type { ChestFields } from './block-fields.type';
import { blockText } from './block-text';
import { isListed, LIST_FIELDS } from './list-fields.constants';
import { listPreview } from '../preview/list-preview';
import { presetOf } from './preset-of';
import { FAIR_LIST, GENEROUS_CONTENTS, GENEROUS_LIST, HARD_CONTENTS, HARD_LIST, HARD_PRICE } from './presets.constants';
import { PRICE_FIELDS } from './price-fields.constants';
import { priceProblem } from './price-problem';

const CHEST_PLACES = [
  { id: 'chest', label: blockText('place.chest') },
  { id: 'kakariko', label: blockText('place.kakariko') },
  { id: 'lost-woods', label: blockText('place.lost-woods') },
] as const;

const CHEST_BLOCK: SettingBlock<ChestFields> = {
  key: 'chest_games',
  label: blockText('chests'),
  help: blockText('chests.help'),
  group: 'minigames',
  places: CHEST_PLACES,
  fields: {
    ...LIST_FIELDS,
    chests: { kind: 'number', label: blockText('chestsPerRound'), help: blockText('chestsPerRound.help'), min: 1, max: 16, start: 2, shown: isListed },
    ...PRICE_FIELDS,
  },
  presets: [
    ORIGINAL_PRESET,
    presetOf('fair', { ...FAIR_LIST, at: [1, 8] }),
    presetOf('generous', { ...GENEROUS_LIST, at: [1, 12], chests: 4, contents: GENEROUS_CONTENTS, price: 'by-seed', rupees: [10, 40] }),
    presetOf('hard', { ...HARD_LIST, chests: 1, contents: HARD_CONTENTS, ...HARD_PRICE, rupees: [50, 300] }),
  ],
  preview: listPreview(CHEST_PLACES),
  problem: priceProblem,
};

export { CHEST_BLOCK, CHEST_PLACES };
