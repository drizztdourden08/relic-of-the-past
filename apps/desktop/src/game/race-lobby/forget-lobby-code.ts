/* @layer renderer-lib @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import type { RaceLobbyState } from '@rotp/race-lobby';
import { provenHosts } from '@app/home-link';
import { updateProfile } from '@app/storage/profile-store';
import { GONE_CODES } from './race-lobby.constants';

const forgetLobbyCode = (profileId: string, { failure }: RaceLobbyState): void => {
  if (failure === null || !GONE_CODES.has(failure.code)) return;
  const raceLobby = useProfilesStore.getState().profiles.find(({ id }) => id === profileId)?.raceLobby;
  if (raceLobby === undefined || raceLobby.code === '') return;
  provenHosts.forget(raceLobby.server);
  void updateProfile(profileId, { raceLobby: { ...raceLobby, code: '' } });
};

export { forgetLobbyCode };
