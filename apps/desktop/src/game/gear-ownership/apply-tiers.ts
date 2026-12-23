/* @layer bridge-wasm @kind logic */
import type { GearTiers } from '@rotp/game-core';
import { NO_GEAR, PINNED_SLOT_KEY, gearOwnershipState, raiseTiers } from '@rotp/game-core';
import { persistGear } from './persist-gear';

const sameTiers = (a: GearTiers, b: GearTiers): boolean =>
  a.sword === b.sword && a.shield === b.shield && a.mail === b.mail && a.bow === b.bow;

const applyTiers = (id: string, tiers: GearTiers): void => {
  const current: GearTiers = { ...NO_GEAR, ...gearOwnershipState.record[PINNED_SLOT_KEY] };
  const next = raiseTiers(current, tiers);
  if (sameTiers(current, next)) return;
  gearOwnershipState.record = { ...gearOwnershipState.record, [PINNED_SLOT_KEY]: next };
  persistGear(id, gearOwnershipState.record);
};

export { applyTiers };
