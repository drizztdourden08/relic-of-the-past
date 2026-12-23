/* @layer renderer-components @kind hook */
import { useCallback, useEffect, useState } from 'react';
import { useProfilesStore, useSettingsStore } from '@drizztdourden08/brock-react';
import type { AppSettings } from '@app/settings.type';
import { readConfig, updateConfig } from '@app/storage/profile-store';

const useTrackerNames = (profileId: string | null) => {
  const store = useSettingsStore<AppSettings>();
  const isActive = useProfilesStore((s) => s.active?.id === profileId);
  const activeValue = store((s) => s.settings.namesInTrackers === true);
  const [storedValue, setStoredValue] = useState(false);

  useEffect(() => {
    if (!profileId || isActive) return undefined;
    let live = true;
    void readConfig(profileId)
      .then((config) => { if (live) setStoredValue(config?.namesInTrackers === true); })
      .catch(() => { if (live) setStoredValue(false); });
    return () => { live = false; };
  }, [profileId, isActive]);

  const setTrackerNames = useCallback((next: boolean) => {
    if (!profileId) return;
    if (isActive) {
      store.getState().patch({ namesInTrackers: next });
      return;
    }
    setStoredValue(next);
    void updateConfig(profileId, (config) => ({ ...config, namesInTrackers: next }));
  }, [profileId, isActive, store]);

  return { trackerNames: isActive ? activeValue : storedValue, setTrackerNames };
};

export { useTrackerNames };
