/* @layer shared-game @kind constants */
import { ORIGINAL_PRESET } from '../../setting-blocks/setting-words.constants';
import type { SettingBlock } from '../../setting-pattern';
import { listPreview } from '../preview/list-preview';
import type { DiggingFields } from './block-fields.type';
import { blockText } from './block-text';
import { isListed, LIST_FIELDS } from './list-fields.constants';
import { presetOf } from './preset-of';
import { FAIR_LIST, GENEROUS_CONTENTS, GENEROUS_LIST, HARD_CONTENTS, HARD_LIST, HARD_PRICE } from './presets.constants';
import { PRICE_FIELDS } from './price-fields.constants';
import { priceProblem } from './price-problem';

const DIGGING_PLACES = [{ id: 'digging', label: blockText('place.digging') }] as const;

const DIGGING_BLOCK: SettingBlock<DiggingFields> = {
  key: 'digging_game',
  label: blockText('place.digging'),
  help: blockText('digging.help'),
  group: 'minigames',
  places: DIGGING_PLACES,
  fields: {
    ...LIST_FIELDS,
    seconds: { kind: 'number', label: blockText('seconds'), min: 10, max: 99, start: 30, shown: isListed },
    ...PRICE_FIELDS,
  },
  presets: [
    ORIGINAL_PRESET,
    presetOf('fair', { ...FAIR_LIST, at: [5, 20] }),
    presetOf('generous', { ...GENEROUS_LIST, at: [5, 30], seconds: 45, contents: GENEROUS_CONTENTS, price: 'by-seed', rupees: [30, 50] }),
    presetOf('hard', { ...HARD_LIST, latest: 50, seconds: 25, contents: HARD_CONTENTS, ...HARD_PRICE, rupees: [80, 400] }),
  ],
  preview: listPreview(DIGGING_PLACES),
  problem: priceProblem,
};

export { DIGGING_BLOCK, DIGGING_PLACES };
