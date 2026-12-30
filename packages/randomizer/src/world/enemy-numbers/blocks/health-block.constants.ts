/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { ORIGINAL_PRESET } from '../../setting-blocks/setting-words.constants';
import { ENEMY_GROUPS, ORIGINAL_PERCENT, PERCENT_STEP } from '../enemy-groups.constants';
import { healthPreview } from './health-preview';
import type { SettingBlock } from '../../setting-pattern';
import type { PercentFields } from '../enemy-numbers.type';

const HEALTH_BLOCK: SettingBlock<PercentFields> = {
  key: 'enemy_health',
  label: msg('randomizer-world:block.enemy-health'),
  help: msg('randomizer-world:block.enemy-health.help'),
  group: 'enemies',
  places: ENEMY_GROUPS,
  sharedStart: true,
  fields: {
    percent: {
      kind: 'range', label: msg('randomizer-world:block.enemy-health.percent'), min: 25, max: 400, step: PERCENT_STEP,
      start: [ORIGINAL_PERCENT, ORIGINAL_PERCENT], valueText: (value) => `${value} %`,
    },
  },
  presets: [
    ORIGINAL_PRESET,
    {
      id: 'easy', label: msg('randomizer-world:block.enemy-health.preset.easy'),
      help: msg('randomizer-world:block.enemy-health.preset.easy.help'), place: { percent: [50, 50] },
    },
    {
      id: 'hard', label: msg('randomizer-world:block.enemy-health.preset.hard'),
      help: msg('randomizer-world:block.enemy-health.preset.hard.help'), place: { percent: [150, 200] },
    },
    {
      id: 'expert', label: msg('randomizer-world:block.enemy-health.preset.expert'),
      help: msg('randomizer-world:block.enemy-health.preset.expert.help'), place: { percent: [250, 400] },
    },
    {
      id: 'surprise', label: msg('randomizer-world:block.enemy-health.preset.surprise'),
      help: msg('randomizer-world:block.enemy-health.preset.surprise.help'), place: { percent: [25, 400] },
    },
  ],
  preview: healthPreview,
};

export { HEALTH_BLOCK };
