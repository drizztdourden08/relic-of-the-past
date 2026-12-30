/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { goalPreview } from './goal-preview';
import { GOAL_FIELDS } from './goal-fields.constants';
import { GOAL_PRESETS } from './goal-presets.constants';
import type { SettingBlock } from '../setting-pattern';
import type { GoalCommon, GoalFields } from './goal.type';

const GOAL_BLOCK: SettingBlock<GoalFields, GoalCommon> = {
  key: 'goal',
  label: msg('randomizer-world:block.goal'),
  help: msg('randomizer-world:block.goal.help'),
  group: 'goal',
  places: [{ id: 'game', label: msg('randomizer-world:block.goal') }],
  fields: {},
  common: GOAL_FIELDS,
  presets: GOAL_PRESETS,
  preview: goalPreview,
};

export { GOAL_BLOCK };
