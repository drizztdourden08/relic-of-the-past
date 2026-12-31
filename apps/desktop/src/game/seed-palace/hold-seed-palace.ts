/* @layer bridge-wasm @kind logic */
import { seedPalaceState } from '@rotp/game-core';
import { reassertLiveFlagsAfterLoad } from '../live-settings';

const holdSeedPalace = (isHeld: boolean): void => {
  if (seedPalaceState.isHeld === isHeld) return;
  seedPalaceState.isHeld = isHeld;
  reassertLiveFlagsAfterLoad();
};

export { holdSeedPalace };
