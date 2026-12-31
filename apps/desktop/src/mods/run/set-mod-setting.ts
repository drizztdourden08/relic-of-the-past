/* @layer renderer-app @kind logic */
import { fitsControl } from '@rotp/mods';
import type { ModSetting, ModValue } from '@rotp/mods';
import { useModsStore } from '@app/stores/mods-store';
import { runningMods } from './running-mods';
import { saveModRecord } from './save-mod-record';

const setModSetting = async (modId: string, setting: ModSetting, value: unknown): Promise<void> => {
  const running = runningMods.get(modId);
  if (running === undefined || !fitsControl(setting, value)) return;
  const { key } = setting;
  running.record.settings[key] = value as ModValue;
  useModsStore.setState(({ values }) => ({ values: { ...values, [modId]: { ...values[modId], [key]: value as ModValue } } }));
  running.box?.tell({ kind: 'setting', key, value });
  await saveModRecord(modId);
};

export { setModSetting };
