/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { useLocale, useProfilesStore, useSettingsStore } from '@drizztdourden08/brock-react';
import type { AppSettings } from '@app/settings.type';
import { playedNamePacks } from '@app/profiles/played-name-packs';
import { NO_NAMES, NO_PACKS } from '../active-names.constants';
import { catalogueText } from '../catalogue-text';
import { setActiveNames } from '../set-active-names';
import { loadActiveNames } from '../load-active-names';

const useActiveNames = (): void => {
  const store = useSettingsStore<AppSettings>();
  const enabled = store((s) => s.hydrated && s.settings.namesInTrackers === true);
  const language = useProfilesStore((s) => s.active?.language);
  const packsKey = useProfilesStore((s) => (s.active === null ? NO_PACKS : playedNamePacks(s.active)).join('\n'));
  const { locale } = useLocale();

  useEffect(() => {
    if (!enabled || packsKey === '') {
      setActiveNames(NO_NAMES);
      return undefined;
    }
    let live = true;
    void loadActiveNames({ locale, language, namePacks: packsKey.split('\n'), originalOf: catalogueText }).then((names) => {
      if (live) setActiveNames(names);
    });
    return () => { live = false; };
  }, [enabled, language, packsKey, locale]);
};

export { useActiveNames };
