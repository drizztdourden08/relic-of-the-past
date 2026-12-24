/* @layer bridge-wasm @kind constants */
import { everyItem } from './every-item';
import { startingGear } from './starting-gear';
import type { Loadout, LoadoutId } from './preset.type';

const LOADOUTS: Readonly<Record<LoadoutId, Loadout>> = { 'every-item': everyItem, 'starting-gear': startingGear };

export { LOADOUTS };
