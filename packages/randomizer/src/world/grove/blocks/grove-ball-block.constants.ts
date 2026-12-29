/* @layer shared-game @kind constants */
import { priceProblem } from '../../minigames/blocks/price-problem';
import type { SettingBlock } from '../../setting-pattern';
import type { GroveBallFields } from './grove-fields.type';
import { groveBallPreview } from './grove-ball-preview';
import { groveChoice } from './grove-choice';
import { grovePreset } from './grove-preset';
import { grovePriceFields } from './grove-price-fields';
import { groveText } from './grove-text';
import { GROVE_PRIZE_FIELDS } from './prize-fields.constants';
import { GROVE_OPENS, GROVE_WAY, isOn, NO_GROVE_PRESET } from './shared-fields.constants';

const BALL_PLACE = 'grove-ball';

const GROVE_BALL_BLOCK: SettingBlock<GroveBallFields> = {
  key: 'grove_ball',
  label: groveText('ball'),
  help: groveText('ball.help'),
  group: 'minigames',
  places: [{ id: BALL_PLACE, label: groveText('ball') }],
  fields: {
    way: GROVE_WAY,
    opens: GROVE_OPENS,
    lose: { kind: 'number', label: groveText('lose'), min: 0, max: 5, start: 2, shown: isOn },
    speed: { kind: 'number', label: groveText('speed'), min: 50, max: 200, step: 5, start: 100, shown: isOn },
    faster: { kind: 'number', label: groveText('faster'), min: 0, max: 40, start: 16, shown: isOn },
    after: { kind: 'pick', label: groveText('after'), of: ['choose', 'on'].map((value) => groveChoice('after', value)), start: 'choose', shown: isOn },
    ...GROVE_PRIZE_FIELDS,
    ...grovePriceFields(groveText('price'), groveText('price.original')),
  },
  presets: [
    NO_GROVE_PRESET,
    grovePreset('plain', {}),
    grovePreset('generous', { lose: 4, speed: 85, faster: 8, items: 5, at: [1, 5], price: 'by-seed', rupees: [0, 0] }),
    grovePreset('hard', { lose: 0, speed: 130, faster: 20, at: [2, 8], price: 'rising', rupees: [20, 200], rounds: 8 }),
  ],
  preview: groveBallPreview,
  problem: priceProblem,
};

export { BALL_PLACE, GROVE_BALL_BLOCK };
