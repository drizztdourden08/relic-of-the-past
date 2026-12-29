/* @layer bridge-wasm @kind constants */
import type { GameSprites } from './sprite-packs.type';

const NO_KEY = '';

const NO_SPRITES: GameSprites = { key: NO_KEY, table: { casts: [], cells: [], streamed: [], palettes: [], icons: [] }, items: [], patches: [] };

const NO_PACK_IDS: readonly string[] = [];

export { NO_KEY, NO_PACK_IDS, NO_SPRITES };
