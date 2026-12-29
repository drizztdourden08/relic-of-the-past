/* @layer renderer-components @kind logic */
import { changedRaceKeys } from '@rotp/features';
import { mergeSettings } from '@rotp/game-core';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { raceTamper } from '@app/game/race/race-tamper';
import type { AppSettings } from '@app/settings.type';

const normaliseSettings = (settings: AppSettings, stored: Partial<AppSettings> | null): AppSettings => {
  const { active } = useProfilesStore.getState();
  const race = active?.race;
  if (race !== undefined && active !== null && changedRaceKeys({ ...stored }, race).length > 0) raceTamper.note(active.id);
  return { ...settings, ...mergeSettings(settings, race) };
};

export { normaliseSettings };
