/* @layer bridge-wasm @kind logic */
import { HELD_LADDER_KINDS, arrowTypeOf, maxGearTier } from '@rotp/game-data';
import type { HeldLadderKind } from '@rotp/game-data';
import { wasmGetGameUIState } from '../bridge/ui-state';
import { setGear } from '../host-menu';
import { parseGameUIBuffer } from '../ui-bridge-parser';
import type { GearTiers } from './gear-ownership.type';
import { ownedMax } from './owned-max';

const wornGear = (): GearTiers | null => {
  const ui = wasmGetGameUIState();
  if (!ui) return null;
  const { equipment, inventory } = parseGameUIBuffer(ui.heap, ui.ptr);
  const [bow = 0, boomerang = 0] = inventory.items;
  const { sword, shield, armor, gloves } = equipment;
  return { sword, shield, mail: armor, bow: arrowTypeOf(bow), gloves, boomerang };
};

const isTier = (kind: HeldLadderKind, value: number): boolean => value >= 0 && value <= maxGearTier(kind);

const wearOwnedGear = (): void => {
  const worn = wornGear();
  if (!worn) return;
  const owned = ownedMax();
  HELD_LADDER_KINDS.forEach((kind) => {
    if (isTier(kind, worn[kind]) && owned[kind] > worn[kind]) setGear(kind, owned[kind]);
  });
};

export { wearOwnedGear };
