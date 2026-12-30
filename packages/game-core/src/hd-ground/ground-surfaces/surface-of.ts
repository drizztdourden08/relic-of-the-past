/* @layer bridge-wasm @kind logic */
import { GROWTH_INKS, KNOWN_TILES, SURFACE } from './ground-surfaces.constants';
import type { GroundParts } from './ground-surfaces.type';
import { isSandTile } from './is-sand-tile';
import { pictureMark } from './picture-mark';

const surfaceOf = (inks: Uint8Array, palette: Uint16Array, { hasStone }: GroundParts): number => {
  if (isSandTile(inks)) return hasStone ? SURFACE.sand : SURFACE.plainSand;
  const id = KNOWN_TILES.get(pictureMark(inks)) ?? 0, growth = GROWTH_INKS.get(id);
  if (growth) return palette[growth.ink] === growth.color ? id : 0;
  return hasStone || id === SURFACE.forestFloor ? id : 0;
};

export { surfaceOf };
