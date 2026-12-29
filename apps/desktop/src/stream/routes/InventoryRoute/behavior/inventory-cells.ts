/* @layer renderer-app @kind logic */
import { defaultLayout } from '@app/randomizer/rotp-randomizer/rotp-inventory/default-layout';
import { rotpArtOf } from '@app/randomizer/rotp-randomizer/rotp-tracker/rotp-tracker-art';
import type { InventoryCell } from '../InventoryRoute.type';

const inventoryCells = (held: ReadonlySet<string>): InventoryCell[] =>
  defaultLayout().areas.flatMap(({ rows }) => rows.flat()).flatMap(({ id, tiers }) => {
    const best = tiers.filter((tier) => held.has(tier)).at(-1);
    const art = rotpArtOf(best ?? tiers[0] ?? id);
    return art === null ? [] : [{ id, art, isHeld: best !== undefined }];
  });

export { inventoryCells };
