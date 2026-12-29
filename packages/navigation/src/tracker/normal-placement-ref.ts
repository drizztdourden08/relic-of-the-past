/* @layer renderer-lib @kind logic */
import { buildNormalPlacement } from '@rotp/randomizer';
import type { Placement } from '@rotp/randomizer';

const built = new Map<boolean, Placement>();

const normalPlacement = (hasPalace = false): Placement => {
  const placement = built.get(hasPalace) ?? buildNormalPlacement({ world: { fourSwordPalace: hasPalace } });
  built.set(hasPalace, placement);
  return placement;
};

export { normalPlacement };
