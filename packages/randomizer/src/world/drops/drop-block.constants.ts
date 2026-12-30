/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET, WAY, WAY_LABEL } from '../setting-blocks/setting-words.constants';
import { DROP_CHOICES, DROP_PLACES, DROP_WAY, START_DROP_SHARES } from './drop-lists.constants';
import { dropPreview } from './drop-preview';
import type { SettingBlock } from '../setting-pattern';
import type { DropFields } from './drops.type';

const DROP_BLOCK: SettingBlock<DropFields> = {
  key: 'drops',
  label: msg('randomizer-world:block.drops'),
  help: msg('randomizer-world:block.drops.help'),
  group: 'enemies',
  places: DROP_PLACES,
  sharedStart: true,
  fields: {
    way: {
      kind: 'pick', label: WAY_LABEL,
      of: [WAY.original, { value: DROP_WAY.moved, label: msg('randomizer-world:block.bushes.way.moved') }, WAY.custom],
      start: DROP_WAY.original,
    },
    contents: {
      kind: 'shares', label: msg('randomizer-world:block.bushes.contents'), of: DROP_CHOICES, start: START_DROP_SHARES,
      shown: ({ way }) => way === DROP_WAY.custom,
    },
    odds: { kind: 'switch', label: msg('randomizer-world:block.drops.odds'), start: false },
    chance: {
      kind: 'range', label: msg('randomizer-world:block.drops.chance'), min: 0, max: 100, start: [50, 50],
      valueText: (value) => `${value} %`, shown: ({ odds }) => odds === true,
    },
  },
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'moved', label: msg('randomizer-world:block.bushes.way.moved'),
      help: msg('randomizer-world:block.drops.preset.moved.help'), place: { way: DROP_WAY.moved },
    },
    {
      id: 'generous', label: msg('randomizer-world:block.bushes.preset.generous'),
      help: msg('randomizer-world:block.drops.preset.generous.help'), place: { odds: true, chance: [90, 90] },
    },
    {
      id: 'scarce', label: msg('randomizer-world:block.drops.preset.scarce'),
      help: msg('randomizer-world:block.drops.preset.scarce.help'), place: { odds: true, chance: [15, 15] },
    },
    {
      id: 'no-hearts', label: msg('randomizer-world:block.drops.preset.no-hearts'),
      help: msg('randomizer-world:block.drops.preset.no-hearts.help'),
      place: {
        way: DROP_WAY.custom,
        contents: {
          'heart': 0, 'fairy': 0, 'rupee': 27, 'blue-rupee': 17, 'red-rupee': 7, 'magic': 15, 'full-magic': 5,
          'bomb': 13, 'bombs-4': 3, 'bombs-8': 1, 'arrows-5': 10, 'arrows-10': 2,
        },
      },
    },
  ],
  preview: dropPreview,
};

export { DROP_BLOCK };
