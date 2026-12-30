/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { dungeonNameText } from '../display-names/dungeon-name-text';
import { ORIGINAL_PRESET } from '../setting-blocks/setting-words.constants';
import { AMONG, DUNGEON_WAYS, NEVER_CHOICES } from './entrance-choices.constants';
import { MOVE_STEP, WHOLE_SHARE } from './entrance-draw.constants';
import { entrancePreview } from './entrance-preview';
import { entranceProblem } from './entrance-problem';
import type { FieldValues, SettingBlock } from '../setting-pattern';
import type { EntranceFields } from './entrances.type';

const isMixed = ({ dungeons }: FieldValues): boolean => dungeons === AMONG.value;

const ENTRANCE_BLOCK: SettingBlock<Record<never, never>, EntranceFields> = {
  key: 'entrances',
  label: msg('randomizer-world:block.entrances'),
  help: msg('randomizer-world:block.entrances.help'),
  group: 'world',
  places: [],
  fields: {},
  common: {
    dungeons: { kind: 'pick', label: msg('randomizer-world:block.entrances.dungeons'), of: DUNGEON_WAYS, start: 'original' },
    move: {
      kind: 'range', label: msg('randomizer-world:block.entrances.move'), help: msg('randomizer-world:block.entrances.move.help'),
      min: 0, max: WHOLE_SHARE, step: MOVE_STEP, start: [WHOLE_SHARE, WHOLE_SHARE], valueText: (value) => `${value} %`, shown: isMixed,
    },
    worlds: {
      kind: 'switch', label: msg('randomizer-world:block.entrances.worlds'), help: msg('randomizer-world:block.entrances.worlds.help'),
      start: false, shown: isMixed,
    },
    never: {
      kind: 'ticks', label: msg('randomizer-world:block.entrances.never'), help: msg('randomizer-world:block.entrances.never.help', { get rock() { return dungeonNameText('dungeon-012'); } }),
      of: NEVER_CHOICES, start: ['tower'], shown: isMixed,
    },
  },
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'dungeons',
      label: msg('randomizer-world:block.entrances.preset.dungeons'),
      help: msg('randomizer-world:block.entrances.preset.dungeons.help'),
      common: { dungeons: AMONG.value },
    },
    {
      id: 'both-worlds',
      label: msg('randomizer-world:block.entrances.preset.both-worlds'),
      help: msg('randomizer-world:block.entrances.preset.both-worlds.help'),
      common: { dungeons: AMONG.value, worlds: true },
    },
  ],
  preview: entrancePreview,
  problem: entranceProblem,
};

export { ENTRANCE_BLOCK };
