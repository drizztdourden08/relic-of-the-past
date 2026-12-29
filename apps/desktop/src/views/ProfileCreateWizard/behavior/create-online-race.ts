/* @layer renderer-components @kind logic */
import { getPlatform, useProfilesStore } from '@drizztdourden08/brock-react';
import type { CreateOutcome } from '@drizztdourden08/tessera/composites';
import { raceLobbyLink } from '@app/game/race-lobby';
import type { RacePlaceTokens } from '@app/ipc/race-keys-contract.type';
import type { CreateProfileOptions } from '@app/profiles/types';
import type { CreateContext, ProfileWizardValues } from '../ProfileCreateWizard.type';
import { onlineRaceOptions } from './online-race-options';

const keepHostPlace = async (profileId: string, place: RacePlaceTokens): Promise<void> => {
  await getPlatform().raceKeys?.keepPlace(profileId, place);
  const { active } = useProfilesStore.getState();
  if (active?.id === profileId) await raceLobbyLink.connect(active);
};

const createOnlineRace = async (
  values: ProfileWizardValues, opts: CreateProfileOptions, { onCreateProfile, text }: CreateContext,
): Promise<CreateOutcome> => {
  const made = await onlineRaceOptions(values, opts);
  if (!made.ok) return { success: false, error: text(made.text) };
  const result = await onCreateProfile(made.opts);
  if (!result.success) return { success: false, error: result.error };
  const { profile } = result;
  if (made.place !== null) await keepHostPlace(profile.id, made.place);
  return { success: true, id: profile.id };
};

export { createOnlineRace };
