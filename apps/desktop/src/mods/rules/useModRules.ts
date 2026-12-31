/* @layer renderer-other @kind hook */
import { useEffect } from 'react';
import { useProfilesStore } from '@drizztdourden08/brock-react';
import { getGameState, modMemorySource, subscribeGameState } from '@rotp/game-core';
import { log } from '@app/log-bus';
import { useModsStore } from '@app/stores/mods-store';
import { giveProfileRooms } from '../rooms/give-profile-rooms';
import { hearOfLostRooms } from '../rooms/hear-of-lost-rooms';
import { memoryOfRules } from './memory-of-rules';
import { rulesNow } from './rules-now';
import type { WantedRules } from './rules.type';
import { savedMemory } from './saved-memory';
import { startRules } from './start-rules';
import { syncRules } from './sync-rules';
import { wantedRules } from './wanted-rules';

const wantedNow = (): WantedRules[] =>
  wantedRules({ ...useModsStore.getState(), order: useProfilesStore.getState().active?.mods ?? [] });

const report = (error: unknown): void => { log.app(`The rules of the mods did not start: ${String(error)}`, 'error'); };

const startAfresh = async (): Promise<void> => {
  rulesNow.running = null;
  await savedMemory.load();
  await startRules(wantedNow(), () => null);
};

const useModRules = (runsCode: boolean): void => {
  const order = useProfilesStore((state) => state.active?.mods);
  const taken = useProfilesStore((state) => state.active?.modRooms);
  const { asked, running, found, values } = useModsStore();

  useEffect(() => {
    if (runsCode && getGameState().status === 'running') giveProfileRooms();
  }, [runsCode, asked, taken, found]);

  useEffect(() => {
    if (runsCode && getGameState().status === 'running') syncRules(wantedNow()).catch(report);
  }, [runsCode, order, running, found, values]);

  useEffect(() => {
    if (!runsCode) return undefined;
    modMemorySource.take = memoryOfRules;
    return subscribeGameState(({ status }) => {
      if (status !== 'running') return;
      hearOfLostRooms();
      giveProfileRooms();
      startAfresh().catch(report);
    });
  }, [runsCode]);
};

export { useModRules };
