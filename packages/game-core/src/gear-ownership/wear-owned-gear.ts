/* @layer bridge-wasm @kind logic */
import { GEAR_LADDER_KINDS, arrowTypeOf, maxGearTier } from '@rotp/game-data';
import type { GearLadderKind } from '@rotp/game-data';
import { wasmGetGameUIState } from '../bridge/ui-state';
import { setGear } from '../host-menu';
import { parseGameUIBuffer } from '../ui-bridge-parser';
import type { GearTiers } from './gear-ownership.type';
import { ownedMax } from './owned-max';

const wornGear = (): GearTiers | null => {
  const ui = wasmGetGameUIState();
  if (!ui) return null;
  const { equipment, inventory } = parseGameUIBuffer(ui.heap, ui.ptr);
  return { sword: equipment.sword, shield: equipment.shield, mail: equipment.armor, bow: arrowTypeOf(inventory.items[0] ?? 0) };
};

const isTier = (kind: GearLadderKind, value: number): boolean => value >= 0 && value <= maxGearTier(kind);

const wearOwnedGear = (): void => {
  const worn = wornGear();
  if (!worn) return;
  const owned = ownedMax();
  GEAR_LADDER_KINDS.forEach((kind) => {
    if (isTier(kind, worn[kind]) && owned[kind] > worn[kind]) setGear(kind, owned[kind]);
  });
};

export { wearOwnedGear };
