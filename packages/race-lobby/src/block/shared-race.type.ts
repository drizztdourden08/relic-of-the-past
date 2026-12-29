/* @layer packages @kind types */
import type { LobbySetup } from '@drizztdourden08/archipelia-lobby-protocol';

interface SharedRace {
  setup: LobbySetup;
  data: Uint8Array;
}

export type { SharedRace };
