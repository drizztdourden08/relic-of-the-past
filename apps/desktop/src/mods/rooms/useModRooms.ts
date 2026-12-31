/* @layer renderer-app @kind hook */
import { useEffect } from 'react';
import { useProfilesStore, useSettings } from '@drizztdourden08/brock-react';
import { getGameState, subscribeGameState } from '@rotp/game-core';
import type { AppSettings } from '@app/settings.type';
import { useModsStore } from '@app/stores/mods-store';
import { handOverRooms } from './hand-over-rooms';
import { hearOfLostRooms } from './hear-of-lost-rooms';
import { roomsOfProfile } from './rooms-of-profile';
import { roomsToGive } from './rooms-to-give';

const useModRooms = (runsCode: boolean): void => {
  const { settings } = useSettings<AppSettings>();
  const profile = useProfilesStore((state) => state.active);
  const { read, found, about, stops, crashed } = useModsStore();

  useEffect(() => {
    if (!runsCode || !read || profile === null || getGameState().status !== 'running') return;
    roomsToGive.current = roomsOfProfile(profile, settings);
    handOverRooms();
  }, [runsCode, read, profile, settings, found, about, stops, crashed]);

  useEffect(() => {
    if (!runsCode) return undefined;
    return subscribeGameState(({ status }) => {
      if (status !== 'running') return;
      hearOfLostRooms();
      handOverRooms();
    });
  }, [runsCode]);
};

export { useModRooms };
