/* @layer shared-game @kind logic */
import type { FieldValues, SettingPreset } from '../../setting-pattern';
import { blockText } from './block-text';

const presetOf = (id: 'fair' | 'generous' | 'hard', place: FieldValues): SettingPreset => ({
  id, label: blockText(`preset.${id}`), help: blockText(`preset.${id}.help`), place,
});

export { presetOf };
