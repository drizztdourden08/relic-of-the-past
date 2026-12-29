/* @layer shared-game @kind constants */
import { groveBallPreview } from './grove-ball-preview';
import { groveBlockOf } from './grove-block-of';
import { groveChoice } from './grove-choice';
import type { GroveBallFields } from './grove-fields.type';
import { grovePreset } from './grove-preset';
import { groveText } from './grove-text';
import { isOn } from './shared-fields.constants';

const BALL_PLACE = 'grove-ball';

const GROVE_BALL_BLOCK = groveBlockOf<GroveBallFields>({
  game: 'ball',
  own: {
    lose: { kind: 'number', label: groveText('lose'), min: 0, max: 5, start: 2, shown: isOn },
    speed: { kind: 'number', label: groveText('speed'), min: 50, max: 200, step: 5, start: 100, shown: isOn },
    faster: { kind: 'number', label: groveText('faster'), min: 0, max: 40, start: 16, shown: isOn },
    after: { kind: 'pick', label: groveText('after'), of: ['choose', 'on'].map((value) => groveChoice('after', value)), start: 'choose', shown: isOn },
  },
  price: groveText('price'),
  originalPrice: groveText('price.original'),
  presets: [
    grovePreset('generous', { lose: 4, speed: 85, faster: 8, items: 5, at: [1, 5], price: 'by-seed', rupees: [0, 0] }),
    grovePreset('hard', { lose: 0, speed: 130, faster: 20, at: [2, 8], price: 'rising', rupees: [20, 200], rounds: 8 }),
  ],
  preview: groveBallPreview,
});

export { BALL_PLACE, GROVE_BALL_BLOCK };
