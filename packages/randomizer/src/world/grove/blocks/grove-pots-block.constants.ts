/* @layer shared-game @kind constants */
import { priceProblem } from '../../minigames/blocks/price-problem';
import type { SettingBlock } from '../../setting-pattern';
import type { GrovePotFields } from './grove-fields.type';
import { grovePotsPreview } from './grove-pots-preview';
import { groveChoice } from './grove-choice';
import { grovePreset } from './grove-preset';
import { grovePriceFields } from './grove-price-fields';
import { groveText } from './grove-text';
import { GROVE_PRIZE_FIELDS } from './prize-fields.constants';
import { GROVE_OPENS, GROVE_WAY, isOn, NO_GROVE_PRESET } from './shared-fields.constants';

const POTS_PLACE = 'grove-pots';

const GROVE_POTS_BLOCK: SettingBlock<GrovePotFields> = {
  key: 'grove_pots',
  label: groveText('pots'),
  help: groveText('pots.help'),
  group: 'minigames',
  places: [{ id: POTS_PLACE, label: groveText('pots') }],
  fields: {
    way: GROVE_WAY,
    opens: GROVE_OPENS,
    pots: { kind: 'range', label: groveText('count'), help: groveText('count.help'), min: 3, max: 6, start: [3, 6], shown: isOn },
    moves: { kind: 'range', label: groveText('moves'), help: groveText('moves.help'), min: 2, max: 40, start: [6, 24], shown: isOn },
    tricks: {
      kind: 'ticks', label: groveText('tricks'), of: ['pretend', 'two'].map((value) => groveChoice('tricks', value)), start: ['pretend', 'two'], shown: isOn,
    },
    pays: { kind: 'pick', label: groveText('pays'), of: ['double', 'triple'].map((value) => groveChoice('pays', value)), start: 'double', shown: isOn },
    ...GROVE_PRIZE_FIELDS,
    ...grovePriceFields(groveText('stake'), groveText('stake.original')),
  },
  presets: [
    NO_GROVE_PRESET,
    grovePreset('plain', {}),
    { ...grovePreset('generous', { pots: [3, 4], moves: [4, 12], tricks: [], pays: 'triple', items: 5, at: [1, 5] }), help: groveText('preset.generous-pots.help') },
    grovePreset('hard', { pots: [4, 6], moves: [10, 30], at: [2, 8], price: 'rising', rupees: [20, 200], rounds: 8 }),
  ],
  preview: grovePotsPreview,
  problem: priceProblem,
};

export { GROVE_POTS_BLOCK, POTS_PLACE };
