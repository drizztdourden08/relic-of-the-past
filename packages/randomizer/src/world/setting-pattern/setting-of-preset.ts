/* @layer shared-game @kind logic */
import { startSettingOf } from './start-setting-of';
import type { BlockSetting, SettingBlock, SettingPreset } from './setting-block.type';

/** The start setting with what the preset changes, for every place alike. */
const settingOfPreset = (block: SettingBlock, { place, common }: SettingPreset): BlockSetting => {
  const start = startSettingOf(block);
  return {
    shared: start.shared,
    common: { ...start.common, ...common },
    places: Object.fromEntries(Object.entries(start.places).map(([id, values]) => [id, { ...values, ...place }])),
  };
};

export { settingOfPreset };
