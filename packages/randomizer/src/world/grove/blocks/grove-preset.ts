/* @layer shared-game @kind logic */
import type { FieldValues, SettingPreset } from '../../setting-pattern';
import { groveText } from './grove-text';

const grovePreset = (id: 'plain' | 'generous' | 'hard', place: FieldValues): SettingPreset =>
  ({ id, label: groveText(`preset.${id}`), help: groveText(`preset.${id}.help`), place: { way: 'on', ...place } });

export { grovePreset };
