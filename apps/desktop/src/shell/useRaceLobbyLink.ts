/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { getPlatform, profileRemoval, useProfilesStore } from '@drizztdourden08/brock-react';
import { raceLobbyLink } from '@app/game/race-lobby';

const useRaceLobbyLink = (): void => {
  const activeId = useProfilesStore((s) => s.active?.id ?? null);
  useEffect(() => {
    const { active } = useProfilesStore.getState();
    if (active?.raceLobby === undefined) return undefined;
    void raceLobbyLink.connect(active);
    return raceLobbyLink.disconnect;
  }, [activeId]);

  useEffect(() => profileRemoval.add(async ({ id }) => {
    await getPlatform().raceKeys?.forget(id).catch(() => undefined);
    return true;
  }), []);
};

export { useRaceLobbyLink };
