/* @layer bridge-wasm @kind logic */
import { isPreparing } from '../../fluid/place-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { leavesShadeOut } from '../../shadow-casting/core-frame';

const shownTiles = (tiles: AreaTiles | null): AreaTiles | null => (tiles && !leavesShadeOut(isPreparing()) ? { ...tiles, withoutShadows: null } : tiles);

export { shownTiles };
