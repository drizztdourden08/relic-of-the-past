/* @layer renderer-lib @kind constants */
import type { OutfitId } from '@rotp/game-data';

const ARMOUR_OUTFITS: readonly [OutfitId, ...OutfitId[]] = ['green', 'blue', 'red'];

const MAX_GLOVES = 2;

export { ARMOUR_OUTFITS, MAX_GLOVES };
