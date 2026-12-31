/* @layer bridge-wasm @kind logic */
import { seedGbaState } from '@rotp/game-core';
import type { GbaValues } from '@rotp/features';
import { reassertLiveFlagsAfterLoad } from '../live-settings';

const holdSeedGba = (values: GbaValues | null): void => {
  if (seedGbaState.values === values) return;
  seedGbaState.values = values;
  reassertLiveFlagsAfterLoad();
};

export { holdSeedGba };
