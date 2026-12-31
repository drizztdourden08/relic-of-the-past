/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { requireHostApi, toast, useSettingsStore, useText } from '@drizztdourden08/brock-react';
import { msg } from '@drizztdourden08/brock-core/i18n';
import { experimentalFeaturesEnabled } from '@rotp/features';
import type { AppSettings } from '@app/settings.type';
import { askForFile } from './ask-for-file';

const useOpenedMods = (): void => {
  const text = useText();
  const store = useSettingsStore<AppSettings>();
  const hydrated = store((state) => state.hydrated);
  const wanted = store((state) => experimentalFeaturesEnabled(state.settings));

  useEffect(() => {
    if (!hydrated) return undefined;
    const take = async (): Promise<void> => {
      for (const { name, bytes } of await requireHostApi().takeOpenedMods()) {
        if (wanted) await askForFile(name, bytes, text);
        else toast(msg('mods:off.experimental'));
      }
    };
    void take();
    return requireHostApi().onModOpened(() => { void take(); });
  }, [hydrated, text, wanted]);
};

export { useOpenedMods };
