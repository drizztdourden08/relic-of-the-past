/* @layer shared-game @kind constants */
import { msg } from '@drizztdourden08/brock-core/i18n';
import { GEAR_FIELDS } from './gear-fields.constants';
import { gearPreview } from './gear-preview';
import { GEAR_PRESETS } from './gear-presets.constants';
import type { SettingBlock } from '../setting-pattern';
import type { GearCommon, GearFields } from './gear-setting.type';

const GEAR_BLOCK: SettingBlock<GearFields, GearCommon> = {
  key: 'gear',
  label: msg('randomizer-world:block.gear'),
  help: msg('randomizer-world:block.gear.help'),
  group: 'world',
  places: [{ id: 'game', label: msg('randomizer-world:block.gear') }],
  fields: {},
  common: GEAR_FIELDS,
  presets: GEAR_PRESETS,
  preview: gearPreview,
};

export { GEAR_BLOCK };
