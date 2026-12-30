/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET, WAY } from '../setting-blocks/setting-words.constants';
import { FLYING_PRESETS } from './flying-presets.constants';
import { BOTH_LEVEL, DARK_LANDINGS, LANDINGS, LIGHT_LANDINGS, ORIGINAL_LEVEL } from './flying-places.constants';
import { flyingPreview } from './flying-preview';
import { flyingProblem } from './flying-problem';
import type { FieldValues, SettingBlock } from '../setting-pattern';
import type { FlyingCommon, FlyingFields } from './flying.type';

const isRicher = ({ level }: FieldValues): boolean => level !== ORIGINAL_LEVEL;

const FLYING_BLOCK: SettingBlock<FlyingFields, FlyingCommon> = {
  key: 'flying',
  label: msg('randomizer-world:block.flying'),
  help: msg('randomizer-world:block.flying.help'),
  group: 'world',
  places: [{ id: 'bird', label: msg('randomizer-world:block.flying') }],
  fields: {},
  common: {
    level: {
      kind: 'pick', label: msg('randomizer-world:block.flying.level'), start: ORIGINAL_LEVEL,
      of: [
        WAY.original,
        { value: 'dark', label: msg('randomizer-world:block.flying.level.dark') },
        { value: BOTH_LEVEL, label: msg('randomizer-world:block.flying.level.both') },
      ],
    },
    light: { kind: 'ticks', label: msg('randomizer-world:block.flying.light'), of: LIGHT_LANDINGS, start: LANDINGS, shown: isRicher },
    dark: { kind: 'ticks', label: msg('randomizer-world:block.flying.dark'), of: DARK_LANDINGS, start: LANDINGS, shown: isRicher },
    offered: {
      kind: 'pick', label: msg('randomizer-world:block.flying.offered'), start: 'all', shown: isRicher,
      of: [{ value: 'all', label: msg('randomizer-world:block.flying.offered.all') }, WAY.bySeed],
    },
    some: {
      kind: 'range', label: msg('randomizer-world:block.flying.some'), min: 1, max: LANDINGS.length, start: [3, 5],
      shown: (values) => isRicher(values) && values['offered'] === WAY.bySeed.value,
    },
    been: {
      kind: 'pick', label: msg('randomizer-world:block.flying.been'), start: 'any', shown: isRicher,
      of: [
        { value: 'any', label: msg('randomizer-world:block.flying.been.any') },
        { value: 'dark', label: msg('randomizer-world:block.flying.been.dark') },
        { value: 'both', label: msg('randomizer-world:block.flying.been.both') },
      ],
    },
    crossing: {
      kind: 'pick', label: msg('randomizer-world:block.flying.crossing'), help: msg('randomizer-world:block.flying.crossing.help'),
      start: 'any-time', shown: ({ level }) => level === BOTH_LEVEL,
      of: [
        { value: 'any-time', label: msg('randomizer-world:block.flying.crossing.any-time') },
        { value: 'once-been', label: msg('randomizer-world:block.flying.crossing.once-been') },
      ],
    },
    pearl: {
      kind: 'pick', label: msg('randomizer-world:block.flying.pearl'), help: msg('randomizer-world:block.flying.pearl.help'),
      start: 'needed', shown: isRicher,
      of: [
        { value: 'needed', label: msg('randomizer-world:block.flying.pearl.needed') },
        { value: 'rabbit', label: msg('randomizer-world:block.flying.pearl.rabbit') },
        { value: 'rabbit-stays', label: msg('randomizer-world:block.flying.pearl.rabbit-stays') },
      ],
    },
  },
  presets: [ORIGINAL_PRESET, ...FLYING_PRESETS],
  preview: flyingPreview,
  problem: flyingProblem,
};

export { FLYING_BLOCK };
