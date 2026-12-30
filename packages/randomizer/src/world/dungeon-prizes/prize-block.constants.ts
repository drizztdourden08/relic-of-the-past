/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { WAY, WAY_LABEL } from '../setting-blocks/setting-words.constants';
import { PRIZE_CHOICES } from './prize-choices.constants';
import { PRIZE_SETTING_PLACES } from './prize-places.constants';
import { prizePreview } from './prize-preview';
import { prizeProblem } from './prize-problem';
import type { SettingBlock } from '../setting-pattern';
import type { PrizeCommon, PrizeFields } from './dungeon-prizes.type';

const PRIZE_BLOCK: SettingBlock<PrizeFields, PrizeCommon> & { lead: string } = {
  key: 'dungeon_prize',
  label: msg('randomizer-world:block.prizes'),
  help: msg('randomizer-world:desc.dungeon_prize_shuffle'),
  group: 'dungeon-items',
  lead: 'shuffle',
  sharedStart: false,
  places: PRIZE_SETTING_PLACES,
  fields: {
    way: { kind: 'pick', label: WAY_LABEL, of: [WAY.bySeed, WAY.chosen, WAY.original], start: 'by-seed' },
    which: {
      kind: 'pick', label: msg('randomizer-world:block.prizes.which'), of: PRIZE_CHOICES, start: 'green-pendant',
      shown: ({ way }) => way === 'chosen',
    },
  },
  common: {
    shuffle: { kind: 'switch', label: msg('randomizer-world:option.dungeon_prize_shuffle'), start: true },
    alike: { kind: 'switch', label: msg('randomizer-world:block.prizes.alike'), start: false },
  },
  presets: [
    { id: 'mixed', label: msg('randomizer-world:block.prizes.preset.mixed'), help: msg('randomizer-world:block.prizes.preset.mixed.help') },
    {
      id: 'alike',
      label: msg('randomizer-world:block.prizes.preset.alike'),
      help: msg('randomizer-world:block.prizes.preset.alike.help'),
      common: { alike: true },
    },
    { id: 'original', label: WAY.original.label, help: msg('randomizer-world:block.prizes.preset.original.help'), common: { shuffle: false } },
  ],
  preview: prizePreview,
  problem: prizeProblem,
};

export { PRIZE_BLOCK };
