/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { NEW_SEED_VALUES } from '../start-of-game';
import { PRESET_PART } from './preset-parts.constants';
import type { BuiltInPreset } from './option-preset.type';

const { plainShopsAndPonds, keysAnywhere, tiersInAnyOrder, medallionsBySeed, medallionsOpen, minigamesBySeed } = PRESET_PART;

const BUILT_IN_PRESETS: readonly BuiltInPreset[] = [
  {
    id: 'original',
    label: msg('randomizer-world:preset.original'),
    help: msg('randomizer-world:preset.original.help'),
    values: { ...NEW_SEED_VALUES },
  },
  {
    id: 'first-time',
    label: msg('randomizer-world:preset.first-time'),
    help: msg('randomizer-world:preset.first-time.help'),
    values: {
      ...NEW_SEED_VALUES,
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
    values: { ...NEW_SEED_VALUES, ...plainShopsAndPonds, ...medallionsBySeed, key_drop_shuffle: false, hints: 'on' },
  },
  {
    id: 'keys-everywhere',
    label: msg('randomizer-world:preset.keys-everywhere'),
    help: msg('randomizer-world:preset.keys-everywhere.help'),
    values: { ...NEW_SEED_VALUES, ...keysAnywhere, ...medallionsBySeed },
  },
  {
    id: 'quick',
    label: msg('randomizer-world:preset.quick'),
    help: msg('randomizer-world:preset.quick.help'),
    values: {
      ...NEW_SEED_VALUES,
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
      ...NEW_SEED_VALUES,
      ...keysAnywhere, ...tiersInAnyOrder, ...medallionsBySeed,
      ...minigamesBySeed, flute_dig_spot: true, accessibility: 'items',
    },
  },
  {
    id: 'race-ready',
    label: msg('randomizer-world:preset.race-ready'),
    help: msg('randomizer-world:preset.race-ready.help'),
    values: { ...NEW_SEED_VALUES, ...plainShopsAndPonds, ...medallionsBySeed, tracker_tells: 'revealed' },
  },
];

export { BUILT_IN_PRESETS };
