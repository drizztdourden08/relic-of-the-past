/* @layer renderer-components @kind logic */
import { changedRaceKeys, withTrickSettings } from '@rotp/features';
import { mergeSettings } from '@rotp/game-core';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { raceTamper } from '@app/game/race/race-tamper';
import { tricksOfProfile } from '@app/randomizer/options/tricks-of-profile';
import type { AppSettings } from '@app/settings.type';

const normaliseSettings = (settings: AppSettings, stored: Partial<AppSettings> | null): AppSettings => {
  const { active } = useProfilesStore.getState();
  const race = active?.race;
  if (race !== undefined && active !== null && changedRaceKeys({ ...stored }, race).length > 0) raceTamper.note(active.id);
  return { ...settings, ...withTrickSettings(mergeSettings(settings, race), tricksOfProfile(active)) };
};

export { normaliseSettings };
