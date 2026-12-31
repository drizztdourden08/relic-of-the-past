/* @layer bridge-wasm @kind logic */
import { DRY_INK, LEAST_DRY_TILES, SAND_INK } from './ground-surfaces.constants';
import type { GroundParts } from './ground-surfaces.type';
import { isSandTile } from './is-sand-tile';

const isDryTile = (inks: Uint8Array): boolean => inks.every((ink) => ink === DRY_INK.grass || ink === SAND_INK.flat);

const hasDryLand = (tiles: readonly Uint8Array[], { hasGrass, hasStone }: GroundParts): boolean =>
  (hasGrass || hasStone) && tiles.filter(isDryTile).length >= LEAST_DRY_TILES && (hasStone || !tiles.some(isSandTile));

export { hasDryLand };
