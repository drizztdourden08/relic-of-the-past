/* @layer renderer-app @kind logic */
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { readMembership } from '@drizztdourden08/brock-randomizer/renderer';
import type { HomePlace } from '@app/home-link';

const placeOf = (server: string, code: string | undefined): HomePlace | null => (code ? { server, code } : null);

const lobbyPlaceNow = async (): Promise<HomePlace | null> => {
  const { active } = useProfilesStore.getState();
  if (active === null) return null;
  if (active.raceLobby !== undefined) return placeOf(active.raceLobby.server, active.raceLobby.code);
  const membership = await readMembership(active.id);
  return membership === null ? null : placeOf(membership.server, membership.lobby.code);
};

export { lobbyPlaceNow };
