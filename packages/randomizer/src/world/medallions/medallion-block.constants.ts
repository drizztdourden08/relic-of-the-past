/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { dungeonNameText } from '../display-names/dungeon-name-text';
import { ORIGINAL_PRESET, WAY, WAY_LABEL } from '../setting-blocks/setting-words.constants';
import { MEDALLION_CHOICES } from './medallion-choices.constants';
import { MEDALLION_PLACES } from './medallion-places.constants';
import { medallionPreview } from './medallion-preview';
import { medallionProblem } from './medallion-problem';
import type { SettingBlock } from '../setting-pattern';
import type { MedallionCommon, MedallionFields } from './medallion-block.type';

const EVERY_MEDALLION = MEDALLION_CHOICES.map(({ value }) => value);

const MEDALLION_BLOCK: SettingBlock<MedallionFields, MedallionCommon> = {
  key: 'medallions',
  label: msg('randomizer-world:block.medallions'),
  help: msg('randomizer-world:block.medallions.help', {
    get mire() { return dungeonNameText('dungeon-011'); },
    get rock() { return dungeonNameText('dungeon-012'); },
  }),
  group: 'dungeon-items',
  sharedStart: false,
  places: MEDALLION_PLACES,
  fields: {
    way: { kind: 'pick', label: WAY_LABEL, of: [WAY.original, WAY.bySeed, WAY.chosen, WAY.open], start: 'original' },
    which: {
      kind: 'pick', label: msg('randomizer-world:block.medallions.which'), of: MEDALLION_CHOICES, start: 'ether',
      shown: ({ way }) => way === 'chosen',
    },
    drawn: {
      kind: 'ticks', label: msg('randomizer-world:block.medallions.drawn'), of: MEDALLION_CHOICES, start: EVERY_MEDALLION,
      shown: ({ way }) => way === 'by-seed',
    },
  },
  common: {
    same: { kind: 'switch', label: msg('randomizer-world:block.medallions.same'), start: true },
    sign: {
      kind: 'pick',
      label: msg('randomizer-world:block.medallions.sign'),
      of: [
        { value: 'shown', label: msg('randomizer-world:block.medallions.sign.shown') },
        { value: 'hidden', label: msg('randomizer-world:block.medallions.sign.hidden') },
      ],
      start: 'shown',
    },
  },
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'by-seed',
      label: msg('randomizer-world:block.medallions.preset.by-seed'),
      help: msg('randomizer-world:block.medallions.preset.by-seed.help'),
      place: { way: 'by-seed' },
    },
    {
      id: 'open',
      label: msg('randomizer-world:block.medallions.preset.open'),
      help: msg('randomizer-world:block.medallions.preset.open.help'),
      place: { way: 'open' },
    },
  ],
  preview: medallionPreview,
  problem: medallionProblem,
};

export { MEDALLION_BLOCK };
