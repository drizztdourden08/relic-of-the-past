/* @layer renderer-lib @kind logic */
import { changedRaceKeys, lockedSettingsOf, withTrickSettings } from '@rotp/features';
import type { GameSettings } from '@rotp/features';
import { mergeSettings } from '@rotp/game-core';
import { log } from '@app/log-bus';
import { tricksOfProfile } from '@app/randomizer/options/tricks-of-profile';
import { updateConfig } from '@app/storage/profile-store';
import { raceTamper } from './race-tamper';

const raceSettingsForStart = async (profile: Profile, stored: Record<string, unknown> | null): Promise<GameSettings> => {
  const { id, race } = profile;
  const settings = withTrickSettings(mergeSettings(stored ?? {}, race), tricksOfProfile(profile));
  const changed = race === undefined ? [] : changedRaceKeys(stored ?? {}, race);
  if (race === undefined || changed.length === 0) return settings;
  log.app(`[Race] Settings changed outside the app were set right again: ${changed.join(', ')}`, 'warn');
  raceTamper.note(id);
  await updateConfig(id, (current) => ({ ...current, ...lockedSettingsOf(race) }));
  return settings;
};

export { raceSettingsForStart };
