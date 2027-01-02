/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { useProfilesStore, useSettings } from '@drizztdourden08/brock-react';
import { getGameState, subscribeGameState } from '@rotp/game-core';
import type { AppSettings } from '@app/settings.type';
import { useModsStore } from '@app/stores/mods-store';
import { handOverWorld } from './hand-over-world';
import { hearOfLostRooms } from './hear-of-lost-rooms';
import { worldOfProfile } from './world-of-profile';
import { worldToGive } from './world-to-give';

const useModWorld = (runsCode: boolean): void => {
  const { settings } = useSettings<AppSettings>();
  const profile = useProfilesStore((state) => state.active);
  const { read, found, about, stops, crashed } = useModsStore();

  useEffect(() => {
    if (!runsCode || !read || profile === null || getGameState().status !== 'running') return;
    worldToGive.current = worldOfProfile(profile, settings);
    handOverWorld();
  }, [runsCode, read, profile, settings, found, about, stops, crashed]);

  useEffect(() => {
    if (!runsCode) return undefined;
    return subscribeGameState(({ status }) => {
      if (status !== 'running') return;
      hearOfLostRooms();
      handOverWorld();
    });
  }, [runsCode]);
};

export { useModWorld };
