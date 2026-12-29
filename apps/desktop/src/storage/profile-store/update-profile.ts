/* @layer renderer-lib @kind logic */
import { updateProfile as updateStoredProfile, useProfilesStore } from '@drizztdourden08/brock-react';
import type { Profile, ProfilePatch } from '@drizztdourden08/brock-core';
import { tellRaceLock } from '@app/game/race/tell-race-lock';
import { withoutRaceFields } from './without-race-fields';

const updateProfile = async (id: string, patch: ProfilePatch): Promise<Profile | null> => {
  const race = useProfilesStore.getState().profiles.find((profile) => profile.id === id)?.race;
  const allowed = withoutRaceFields(patch, race);
  if (Object.keys(allowed).length < Object.keys(patch).length) tellRaceLock();
  const updated = await updateStoredProfile(id, allowed);
  const store = useProfilesStore.getState();
  if (updated && store.active?.id === id) store.setActive(updated);
  await store.refresh();
  return updated;
};

export { updateProfile };
