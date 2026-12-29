/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET } from '../setting-blocks/setting-words.constants';
import { GEAR_BOTTLES } from './gear-items.constants';
import type { SettingPreset } from '../setting-pattern';

const GEAR_PRESETS: readonly SettingPreset[] = [
  ORIGINAL_PRESET,
  {
    id: 'traveller',
    label: msg('randomizer-world:block.gear.preset.traveller'),
    help: msg('randomizer-world:block.gear.preset.traveller.help'),
    common: { items: ['lamp', 'boots'], sword: [1, 1], shield: [1, 1], bottles: [1, 1], bombs: [10, 10], rupees: [100, 100] },
  },
  {
    id: 'hero',
    label: msg('randomizer-world:block.gear.preset.hero'),
    help: msg('randomizer-world:block.gear.preset.hero.help'),
    common: {
      items: ['lamp', 'boots', 'flippers', 'hookshot', 'hammer'],
      sword: [2, 2], shield: [2, 2], mail: [1, 1], glove: [1, 1], bow: [1, 1],
      hearts: [8, 8], bottles: [2, 2], contents: ['red-potion', 'fairy'],
      bombbag: [2, 2], quiver: [2, 2], magic: [1, 1], bombs: [20, 20], arrows: [30, 30], rupees: [300, 300],
    },
  },
  {
    id: 'by-seed',
    label: msg('randomizer-world:block.gear.preset.by-seed'),
    help: msg('randomizer-world:block.gear.preset.by-seed.help'),
    common: {
      more: [1, 4], sword: [0, 2], shield: [0, 2], mail: [0, 1], glove: [0, 1], bow: [0, 1], ocarina: [0, 1],
      hearts: [3, 6], bottles: [0, 2], contents: Object.keys(GEAR_BOTTLES),
      bombbag: [0, 2], quiver: [0, 2], magic: [0, 1], bombs: [0, 20], arrows: [0, 30], rupees: [0, 300],
    },
  },
];

export { GEAR_PRESETS };
