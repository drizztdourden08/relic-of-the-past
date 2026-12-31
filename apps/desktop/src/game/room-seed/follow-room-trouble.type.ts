/* @layer renderer-app @kind types */
import type { OnlineNotice } from '@drizztdourden08/brock-randomizer/archipelago';

interface RoomTrouble {
  onRefused(notice: OnlineNotice): void;
  onNoSeed(): void;
}

export type { RoomTrouble };
