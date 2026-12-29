/* @layer renderer-components @kind logic */
import type { Text } from '@drizztdourden08/brock-core/i18n';
import { settingOfPreset, valuesOfSetting } from '@rotp/randomizer';
import type { SettingBlock } from '@rotp/randomizer';
import type { ReadyPreset } from '@app/views/OptionPresets';

const readyPresetsOfBlock = (block: SettingBlock, text: (text: Text) => string): readonly ReadyPreset[] =>
  block.presets.map((preset) => ({
    id: preset.id,
    label: text(preset.label),
    help: text(preset.help),
    values: valuesOfSetting(block, settingOfPreset(block, preset)),
  }));

export { readyPresetsOfBlock };
