/* @layer renderer-stores @kind logic */
import { liveSettingsNow } from '@app/game/live-settings';
import { controlSettingsMemo } from './control-settings-memo';
import { defaultItem } from './default-item';
import { syncControlSettings } from './sync-control-settings';

const refreshControlSettings = (): void => {
  const settings = liveSettingsNow();
  if (!settings) return;
  const item = defaultItem(settings);
  if (settings === controlSettingsMemo.lastApplied && item === controlSettingsMemo.item) return;
  controlSettingsMemo.lastApplied = settings;
  controlSettingsMemo.item = item;
  syncControlSettings(settings);
};

export { refreshControlSettings };
