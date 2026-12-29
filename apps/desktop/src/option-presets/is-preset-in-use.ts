/* @layer renderer-lib @kind logic */
import { SETTING_BLOCKS, isSameSetting, settingKeysOf, settingOfValues } from '@rotp/randomizer';
import { settledOptionsOf } from '@app/hooks/randomizer/settled-options-of';
import { presetScopeKeys } from './preset-scope-keys';
import { withPresetValues } from './with-preset-values';
import type { OwnPreset, PresetValues } from './option-presets.type';

const isPresetInUse = (current: PresetValues, preset: Pick<OwnPreset, 'scope' | 'values'>): boolean => {
  const now = settledOptionsOf(current).values;
  const then = settledOptionsOf(withPresetValues(current, preset)).values;
  const keys = presetScopeKeys(preset.scope);
  const blocks = SETTING_BLOCKS.filter((block) => settingKeysOf(block).some((key) => keys.has(key)));
  const inBlocks = new Set(blocks.flatMap(settingKeysOf));
  return blocks.every((block) => isSameSetting(block, settingOfValues(block, now), settingOfValues(block, then)))
    && [...keys].every((key) => inBlocks.has(key) || now[key] === then[key]);
};

export { isPresetInUse };
