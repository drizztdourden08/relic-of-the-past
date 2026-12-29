/* @layer renderer-stores @kind hook */
import { create } from 'zustand';
import { RULES_UNKNOWN } from '@rotp/race-lobby';
import type { RaceRoomStore } from './race-room-store.type';

const useRaceRoomStore = create<RaceRoomStore>()(() => ({ rules: RULES_UNKNOWN, places: [] }));

export { useRaceRoomStore };
