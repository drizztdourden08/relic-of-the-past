/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { PRESET_PART } from './preset-parts.constants';
import type { BuiltInPreset } from './option-preset.type';

const { plainShopsAndPonds, keysAnywhere, tiersInAnyOrder, medallionsBySeed, medallionsOpen, minigamesBySeed } = PRESET_PART;

const BUILT_IN_PRESETS: readonly BuiltInPreset[] = [
  {
    id: 'original',
    label: msg('randomizer-world:preset.original'),
    help: msg('randomizer-world:preset.original.help'),
    values: {},
  },
  {
    id: 'first-time',
    label: msg('randomizer-world:preset.first-time'),
    help: msg('randomizer-world:preset.first-time.help'),
    values: {
      ...plainShopsAndPonds,
      key_drop_shuffle: false,
      hints: 'full',
      story_pedestal_gate: 'twoPendants',
      crystals_needed_for_gt: 5,
      crystals_needed_for_ganon: 5,
    },
  },
  {
    id: 'classic',
    label: msg('randomizer-world:preset.classic'),
    help: msg('randomizer-world:preset.classic.help'),
    values: { ...plainShopsAndPonds, ...medallionsBySeed, key_drop_shuffle: false, hints: 'on' },
  },
  {
    id: 'keys-everywhere',
    label: msg('randomizer-world:preset.keys-everywhere'),
    help: msg('randomizer-world:preset.keys-everywhere.help'),
    values: { ...keysAnywhere, ...medallionsBySeed },
  },
  {
    id: 'quick',
    label: msg('randomizer-world:preset.quick'),
    help: msg('randomizer-world:preset.quick.help'),
    values: {
      ...plainShopsAndPonds,
      ...medallionsOpen,
      key_drop_shuffle: false,
      story_pedestal_gate: 'onePendant',
      crystals_needed_for_gt: 3,
      crystals_needed_for_ganon: 3,
      open_pyramid: 'open',
    },
  },
  {
    id: 'chaos',
    label: msg('randomizer-world:preset.chaos'),
    help: msg('randomizer-world:preset.chaos.help'),
    values: {
      ...keysAnywhere, ...tiersInAnyOrder, ...medallionsBySeed,
      ...minigamesBySeed, flute_dig_spot: true, accessibility: 'items',
    },
  },
  {
    id: 'race-ready',
    label: msg('randomizer-world:preset.race-ready'),
    help: msg('randomizer-world:preset.race-ready.help'),
    values: { ...plainShopsAndPonds, ...medallionsBySeed },
  },
];

export { BUILT_IN_PRESETS };
