/* @layer renderer-components @kind hook */
import { useMemo } from 'react';
import { useSettings } from '@drizztdourden08/brock-react';
import type { RaceDraft } from '@app/race-draft';
import { DEFAULT_SETTINGS } from '@app/settings.constants';
import type { AppSettings } from '@app/settings.type';

const useShownRaceSettings = (chosen: RaceDraft['settings']): AppSettings => {
  const { settings } = useSettings<AppSettings>();
  const { developerToolsEnabled, experimentalFeaturesEnabled } = settings;
  return useMemo(
    () => ({ ...DEFAULT_SETTINGS, ...chosen, developerToolsEnabled, experimentalFeaturesEnabled }),
    [chosen, developerToolsEnabled, experimentalFeaturesEnabled],
  );
};

export { useShownRaceSettings };
