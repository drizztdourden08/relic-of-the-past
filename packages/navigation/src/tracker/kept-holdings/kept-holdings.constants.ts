/* @layer bridge-wasm @kind constants */
import type { ItemId } from '@rotp/game-data';

const OWNED_KIND = { sword: 0, mail: 2, silverArrows: 3, gloves: 4 } as const;
const EMPTY_RUNG_PLACE = { explosives: 0, projectiles: 1, meter: 2 } as const;
const HEALTH_PER_PIECE = 2;
const SILVER_BOW = 3;
const FLUTE: ItemId = 'item-021';
const AWAKE_FLUTE: ItemId = 'item-075';

export { AWAKE_FLUTE, EMPTY_RUNG_PLACE, FLUTE, HEALTH_PER_PIECE, OWNED_KIND, SILVER_BOW };
