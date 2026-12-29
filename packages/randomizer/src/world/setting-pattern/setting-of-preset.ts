/* @layer shared-game @kind logic */
import { SHARED_PLACE } from './setting-pattern.constants';
import { startSettingOf } from './start-setting-of';
import type { BlockSetting, SettingBlock, SettingPreset } from './setting-block.type';

const settingOfPreset = (block: SettingBlock, { place, common }: SettingPreset): BlockSetting => {
  const start = startSettingOf(block);
  return {
    shared: start.shared,
    common: { ...start.common, ...common },
    places: Object.fromEntries(Object.entries(start.places).map(([id, values]) =>
      [id, start.shared && id !== SHARED_PLACE.id ? values : { ...values, ...place }])),
  };
};

export { settingOfPreset };
