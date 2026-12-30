/* @layer bridge-wasm @kind logic */
import { DRY_INK, LEAST_DRY_TILES, SAND_INK } from './ground-surfaces.constants';

const isDryTile = (inks: Uint8Array): boolean => inks.every((ink) => ink === DRY_INK.grass || ink === SAND_INK.flat);

const hasDryLand = (tiles: readonly Uint8Array[]): boolean => tiles.filter(isDryTile).length >= LEAST_DRY_TILES;

export { hasDryLand };
