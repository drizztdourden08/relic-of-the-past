/* @layer bridge-wasm @kind logic */
import { getPlatform } from '@drizztdourden08/brock-react';
import { writeJson } from '@drizztdourden08/brock-core';
import type { SlotRecord } from '@rotp/game-core';
import { gearOwnershipState, gearOwnershipPath } from '@rotp/game-core';

const persistGear = (id: string, next: SlotRecord): void => {
  gearOwnershipState.writeQueue = gearOwnershipState.writeQueue
    .then(() => writeJson(getPlatform().files, gearOwnershipPath(id), next))
    .catch(() => undefined);
};

export { persistGear };
