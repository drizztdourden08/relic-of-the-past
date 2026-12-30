/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET, WAY } from '../setting-blocks/setting-words.constants';
import { ARENA_BOSSES } from './arena-bosses.constants';
import { arenaPreview } from './arena-preview';
import { arenaProblem } from './arena-problem';
import { BOSS_ARENAS } from './boss-arenas.constants';
import { hasNoDrawnArena } from './has-no-drawn-arena';
import type { SettingBlock, SettingChoice } from '../setting-pattern';
import type { ArenaCommon, ArenaFields } from './boss-arenas.type';

const BOSS_CHOICES: readonly SettingChoice[] = ARENA_BOSSES.map(({ id, label }) => ({ value: id, label }));

const ARENA_BLOCK: SettingBlock<ArenaFields, ArenaCommon> = {
  key: 'boss_shuffle',
  label: msg('randomizer-world:block.boss-shuffle'),
  help: msg('randomizer-world:block.boss-shuffle.help'),
  group: 'enemies',
  places: BOSS_ARENAS,
  fields: {
    boss: {
      kind: 'pick', label: msg('randomizer-world:block.boss-shuffle.boss'), of: [WAY.original, WAY.bySeed, ...BOSS_CHOICES], start: 'original',
    },
  },
  common: {
    often: {
      kind: 'pick',
      label: msg('randomizer-world:block.boss-shuffle.often'),
      of: [
        { value: 'once', label: msg('randomizer-world:block.boss-shuffle.often.once') },
        { value: 'any', label: msg('randomizer-world:block.boss-shuffle.often.any') },
      ],
      start: 'once',
    },
    joins: {
      kind: 'ticks', label: msg('randomizer-world:block.boss-shuffle.joins'), of: BOSS_CHOICES, start: BOSS_CHOICES.map(({ value }) => value),
    },
  },
  commonIdle: hasNoDrawnArena,
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'swapped', label: msg('randomizer-world:block.boss-shuffle.preset.swapped'),
      help: msg('randomizer-world:block.boss-shuffle.preset.swapped.help'), place: { boss: 'by-seed' },
    },
    {
      id: 'surprise', label: msg('randomizer-world:block.boss-shuffle.preset.surprise'),
      help: msg('randomizer-world:block.boss-shuffle.preset.surprise.help'), place: { boss: 'by-seed' }, common: { often: 'any' },
    },
  ],
  preview: arenaPreview,
  problem: arenaProblem,
};

export { ARENA_BLOCK };
