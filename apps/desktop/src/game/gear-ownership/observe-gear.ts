/* @layer bridge-wasm @kind logic */
import { arrowTypeOf } from '@rotp/game-data';
import type { GameUIState } from '@rotp/game-data';
import { getProfileId, gearOwnershipState, raiseTiers, wantedTakeover } from '@rotp/game-core';
import type { GearTiers } from '@rotp/game-core';
import { applyTiers } from './apply-tiers';
import { initGearOwnership } from './init-gear-ownership';
import { isFreshGame } from './is-fresh-game';
import { restartGear } from './restart-gear';

const tiersFrom = (state: GameUIState): GearTiers => ({
  sword: state.equipment.sword,
  shield: state.equipment.shield,
  mail: state.equipment.armor,
  bow: Math.max(arrowTypeOf(state.inventory.items[0] ?? 0), 0),
});

const observeGear = (state: GameUIState, prev: GameUIState | null): void => {
  const id = getProfileId();
  initGearOwnership(id);
  if (!id) return;
  if (wantedTakeover() && isFreshGame(state) && !isFreshGame(prev)) restartGear(id);
  const tiers = tiersFrom(state);
  if (!gearOwnershipState.loaded) {
    const held = gearOwnershipState.pending;
    gearOwnershipState.pending = held ? raiseTiers(held, tiers) : tiers;
    return;
  }
  applyTiers(id, tiers);
};

export { observeGear };
