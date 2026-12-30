/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { dungeonNameText } from '../display-names/dungeon-name-text';
import { ORIGINAL_PRESET } from '../setting-blocks/setting-words.constants';
import {
  AMONG, DOOR_WAYS, HOLD_CHOICES, HOLD_GROUPS, KEEP_CHOICES, KEEP_GROUPS, NEVER_CHOICES, NEVER_GROUPS, STAY_CHOICES, STAY_GROUPS,
} from './entrance-choices.constants';
import { MOVE_STEP, WHOLE_SHARE } from './entrance-draw.constants';
import { entrancePreview } from './entrance-preview';
import { entranceProblem } from './entrance-problem';
import type { FieldValues, SettingBlock } from '../setting-pattern';
import type { EntranceFields } from './entrances.type';

const moveDungeons = ({ dungeons }: FieldValues): boolean => dungeons === AMONG.value;

const moveCaves = ({ caves }: FieldValues): boolean => caves === AMONG.value;

const moveShops = ({ shops }: FieldValues): boolean => shops === AMONG.value;

const movePassages = ({ passages }: FieldValues): boolean => passages === AMONG.value;

const moveAny = (values: FieldValues): boolean => [moveDungeons, moveCaves, moveShops, movePassages].some((move) => move(values));

const ENTRANCE_BLOCK: SettingBlock<Record<never, never>, EntranceFields> = {
  key: 'entrances',
  label: msg('randomizer-world:block.entrances'),
  help: msg('randomizer-world:block.entrances.help'),
  group: 'world',
  places: [],
  fields: {},
  common: {
    dungeons: { kind: 'pick', label: msg('randomizer-world:block.entrances.dungeons'), of: DOOR_WAYS, start: 'original' },
    caves: {
      kind: 'pick', label: msg('randomizer-world:block.entrances.caves'), help: msg('randomizer-world:block.entrances.caves.help'),
      of: DOOR_WAYS, start: 'original',
    },
    shops: {
      kind: 'pick', label: msg('randomizer-world:block.entrances.shops'), help: msg('randomizer-world:block.entrances.shops.help'),
      of: DOOR_WAYS, start: 'original',
    },
    passages: {
      kind: 'pick', label: msg('randomizer-world:block.entrances.passages'), help: msg('randomizer-world:block.entrances.passages.help', { get rock() { return dungeonNameText('dungeon-012'); } }),
      of: DOOR_WAYS, start: 'original',
    },
    move: {
      kind: 'range', label: msg('randomizer-world:block.entrances.move'), help: msg('randomizer-world:block.entrances.move.help'),
      min: 0, max: WHOLE_SHARE, step: MOVE_STEP, start: [WHOLE_SHARE, WHOLE_SHARE], valueText: (value) => `${value} %`, shown: moveAny,
    },
    worlds: {
      kind: 'switch', label: msg('randomizer-world:block.entrances.worlds'), help: msg('randomizer-world:block.entrances.worlds.help'),
      start: false, shown: moveAny,
    },
    never: {
      kind: 'ticks', label: msg('randomizer-world:block.entrances.never'), help: msg('randomizer-world:block.entrances.never.help', { get rock() { return dungeonNameText('dungeon-012'); } }),
      of: NEVER_CHOICES, groups: NEVER_GROUPS, start: ['tower'], shown: moveDungeons,
    },
    stay: {
      kind: 'ticks', label: msg('randomizer-world:block.entrances.stay'), of: STAY_CHOICES, groups: STAY_GROUPS, start: [], shown: moveCaves,
    },
    keep: {
      kind: 'ticks', label: msg('randomizer-world:block.entrances.keep'), of: KEEP_CHOICES, groups: KEEP_GROUPS, start: [], shown: moveShops,
    },
    hold: {
      kind: 'ticks', label: msg('randomizer-world:block.entrances.hold'), of: HOLD_CHOICES, groups: HOLD_GROUPS, start: [], shown: movePassages,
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
    {
      id: 'caves',
      label: msg('randomizer-world:block.entrances.preset.caves'),
      help: msg('randomizer-world:block.entrances.preset.caves.help'),
      common: { caves: AMONG.value },
    },
    {
      id: 'dungeons-and-caves',
      label: msg('randomizer-world:block.entrances.preset.dungeons-and-caves'),
      help: msg('randomizer-world:block.entrances.preset.dungeons-and-caves.help'),
      common: { dungeons: AMONG.value, caves: AMONG.value, worlds: true },
    },
    {
      id: 'everything',
      label: msg('randomizer-world:block.entrances.preset.everything'),
      help: msg('randomizer-world:block.entrances.preset.everything.help'),
      common: { dungeons: AMONG.value, caves: AMONG.value, shops: AMONG.value, passages: AMONG.value, worlds: true },
    },
  ],
  preview: entrancePreview,
  problem: entranceProblem,
};

export { ENTRANCE_BLOCK };
