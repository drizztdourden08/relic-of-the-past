/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET } from '../setting-blocks/setting-words.constants';
import {
  LASTING_KINDS, LOOK_CHOICES, SHARE_STEP, START_KINDS, TAKE_STEP, TAKING_KINDS, TRAP_CHOICES, TRAP_LOOK,
} from './trap-choices.constants';
import { trapFieldShown } from './trap-field-shown';
import { trapPreview } from './trap-preview';
import { trapProblem } from './trap-problem';
import type { SettingBlock, SettingFields } from '../setting-pattern';
import type { TrapFields } from './traps.type';

const TRAP_BLOCK: SettingBlock<SettingFields, TrapFields> = {
  key: 'traps',
  label: msg('randomizer-world:block.traps'),
  help: msg('randomizer-world:block.traps.help'),
  group: 'items',
  places: [{ id: 'game', label: msg('randomizer-world:block.traps') }],
  fields: {},
  common: {
    share: {
      kind: 'range', label: msg('randomizer-world:block.traps.share'), help: msg('randomizer-world:block.traps.share.help'),
      min: 0, max: 100, step: SHARE_STEP, start: [0, 0], valueText: (value) => `${value} %`,
    },
    kinds: {
      kind: 'shares', label: msg('randomizer-world:block.traps.kinds'), of: TRAP_CHOICES, start: START_KINDS, shown: trapFieldShown.hasTraps,
    },
    bees: {
      kind: 'range', label: msg('randomizer-world:block.traps.bees'), min: 1, max: 15, start: [4, 4], shown: trapFieldShown.hasKind(['bees']),
    },
    seconds: {
      kind: 'range', label: msg('randomizer-world:block.traps.seconds'), help: msg('randomizer-world:block.traps.seconds.help'),
      min: 5, max: 60, step: SHARE_STEP, start: [15, 15], shown: trapFieldShown.hasKind(LASTING_KINDS),
    },
    take: {
      kind: 'range', label: msg('randomizer-world:block.traps.take'), help: msg('randomizer-world:block.traps.take.help'),
      min: 10, max: 100, step: TAKE_STEP, start: [50, 50], valueText: (value) => `${value} %`, shown: trapFieldShown.hasKind(TAKING_KINDS),
    },
    look: {
      kind: 'pick', label: msg('randomizer-world:block.traps.look'), help: msg('randomizer-world:block.traps.look.help'),
      of: LOOK_CHOICES, start: TRAP_LOOK.good, shown: trapFieldShown.hasTraps,
    },
  },
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'bees', label: msg('randomizer-world:block.traps.preset.bees'), help: msg('randomizer-world:block.traps.preset.bees.help'),
      common: { share: [25, 25], kinds: { bees: 100, bomb: 0, pain: 0, bunny: 0, dizzy: 0, thief: 0, magic: 0, bag: 0 }, bees: [3, 8] },
    },
    {
      id: 'pranks', label: msg('randomizer-world:block.traps.preset.pranks'), help: msg('randomizer-world:block.traps.preset.pranks.help'),
      common: {
        share: [20, 30], kinds: { bees: 30, bomb: 0, pain: 0, bunny: 35, dizzy: 35, thief: 0, magic: 0, bag: 0 }, look: TRAP_LOOK.mixed,
      },
    },
    {
      id: 'mean', label: msg('randomizer-world:block.traps.preset.mean'), help: msg('randomizer-world:block.traps.preset.mean.help'),
      common: { share: [50, 80], bees: [8, 15], seconds: [20, 40], take: [50, 100] },
    },
  ],
  preview: trapPreview,
  problem: trapProblem,
};

export { TRAP_BLOCK };
