/* @layer renderer-stores @kind types */
import type { RaceLobbyState } from '@rotp/race-lobby';

interface RaceLobbyStore {
  profileId: string | null;
  state: RaceLobbyState | null;
  isFull: boolean;
}

export type { RaceLobbyStore };
