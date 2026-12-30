/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET } from '../setting-blocks/setting-words.constants';
import { thiefPreview } from './thief-preview';
import type { FieldValues, SettingBlock, SettingFields } from '../setting-pattern';
import type { ThiefFields } from './thieves.type';

const takesOwn = ({ takes }: FieldValues): boolean => takes === true;

const THIEF_BLOCK: SettingBlock<SettingFields, ThiefFields> = {
  key: 'thieves',
  label: msg('randomizer-world:block.thieves'),
  help: msg('randomizer-world:block.thieves.help'),
  group: 'enemies',
  places: [{ id: 'game', label: msg('randomizer-world:block.thieves') }],
  fields: {},
  common: {
    beatable: { kind: 'switch', label: msg('randomizer-world:block.thieves.beatable'), start: false },
    health: {
      kind: 'range', label: msg('randomizer-world:block.thieves.health'), help: msg('randomizer-world:block.thieves.health.help'),
      min: 1, max: 64, start: [4, 4], shown: ({ beatable }) => beatable === true,
    },
    takes: { kind: 'switch', label: msg('randomizer-world:block.thieves.takes'), start: false },
    rupees: { kind: 'range', label: msg('randomizer-world:block.thieves.rupees'), min: 0, max: 100, start: [6, 6], shown: takesOwn },
    bombs: { kind: 'range', label: msg('randomizer-world:block.thieves.bombs'), min: 0, max: 20, start: [1, 1], shown: takesOwn },
    arrows: { kind: 'range', label: msg('randomizer-world:block.thieves.arrows'), min: 0, max: 20, start: [1, 1], shown: takesOwn },
  },
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'beatable', label: msg('randomizer-world:block.thieves.preset.beatable'),
      help: msg('randomizer-world:block.thieves.preset.beatable.help'), common: { beatable: true },
    },
    {
      id: 'greedy', label: msg('randomizer-world:block.thieves.preset.greedy'),
      help: msg('randomizer-world:block.thieves.preset.greedy.help'),
      common: { beatable: true, health: [8, 16], takes: true, rupees: [40, 80], bombs: [4, 8], arrows: [5, 10] },
    },
    {
      id: 'harmless', label: msg('randomizer-world:block.thieves.preset.harmless'),
      help: msg('randomizer-world:block.thieves.preset.harmless.help'), common: { takes: true, rupees: [0, 0], bombs: [0, 0], arrows: [0, 0] },
    },
  ],
  preview: thiefPreview,
};

export { THIEF_BLOCK };
