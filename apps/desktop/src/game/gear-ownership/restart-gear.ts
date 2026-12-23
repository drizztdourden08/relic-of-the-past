/* @layer bridge-wasm @kind logic */
import { gearOwnershipState } from '@rotp/game-core';
import { persistGear } from './persist-gear';

const restartGear = (id: string): void => {
  gearOwnershipState.restarted = true;
  gearOwnershipState.pending = null;
  gearOwnershipState.record = {};
  persistGear(id, gearOwnershipState.record);
};

export { restartGear };
