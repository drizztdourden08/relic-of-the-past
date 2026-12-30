/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET, WAY } from '../../setting-blocks/setting-words.constants';
import { ENEMY_GROUPS, MAIL_WAY, ORIGINAL_PERCENT, PERCENT_STEP } from '../enemy-groups.constants';
import { harmPreview } from './harm-preview';
import type { SettingBlock } from '../../setting-pattern';
import type { HarmCommon, PercentFields } from '../enemy-numbers.type';

const HARM_BLOCK: SettingBlock<PercentFields, HarmCommon> = {
  key: 'enemy_damage',
  label: msg('randomizer-world:block.enemy-damage'),
  help: msg('randomizer-world:block.enemy-damage.help'),
  group: 'enemies',
  places: ENEMY_GROUPS,
  sharedStart: true,
  fields: {
    percent: {
      kind: 'range', label: msg('randomizer-world:block.enemy-damage.percent'), min: 0, max: 400, step: PERCENT_STEP,
      start: [ORIGINAL_PERCENT, ORIGINAL_PERCENT], valueText: (value) => `${value} %`,
    },
  },
  common: {
    mail: {
      kind: 'pick', label: msg('randomizer-world:block.enemy-damage.mail'),
      of: [
        WAY.original,
        { value: MAIL_WAY.nothing, label: msg('randomizer-world:block.enemy-damage.mail.nothing') },
        WAY.bySeed,
      ],
      start: MAIL_WAY.original,
    },
    limited: { kind: 'switch', label: msg('randomizer-world:block.enemy-damage.limited'), start: false },
    most: {
      kind: 'number', label: msg('randomizer-world:block.enemy-damage.most'), min: 1, max: 10, start: 4,
      shown: ({ limited }) => limited === true,
    },
  },
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'gentle', label: msg('randomizer-world:block.enemy-damage.preset.gentle'),
      help: msg('randomizer-world:block.enemy-damage.preset.gentle.help'), place: { percent: [50, 50] },
    },
    {
      id: 'hard', label: msg('randomizer-world:block.enemy-damage.preset.hard'),
      help: msg('randomizer-world:block.enemy-damage.preset.hard.help'), place: { percent: [150, 200] }, common: { limited: true, most: 4 },
    },
    {
      id: 'expert', label: msg('randomizer-world:block.enemy-damage.preset.expert'),
      help: msg('randomizer-world:block.enemy-damage.preset.expert.help'), place: { percent: [250, 400] }, common: { mail: MAIL_WAY.nothing },
    },
    {
      id: 'harmless', label: msg('randomizer-world:block.enemy-damage.preset.harmless'),
      help: msg('randomizer-world:block.enemy-damage.preset.harmless.help'), place: { percent: [0, 0] },
    },
  ],
  preview: harmPreview,
};

export { HARM_BLOCK };
