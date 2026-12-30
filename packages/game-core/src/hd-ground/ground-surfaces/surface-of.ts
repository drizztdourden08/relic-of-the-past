/* @layer bridge-wasm @kind logic */
import { GROWTH_INKS, SAND_INK, SURFACE } from './ground-surfaces.constants';
import type { GroundParts } from './ground-surfaces.type';
import { pictureMark } from './picture-mark';
import surfaceTiles from './surface-tiles.json';

const KNOWN: ReadonlyMap<string, number> = new Map(Object.entries(surfaceTiles));
const isSand = (inks: Uint8Array): boolean => inks.includes(SAND_INK.flat) && inks.includes(SAND_INK.crest) && inks.every((ink) => ink === SAND_INK.flat || ink === SAND_INK.crest);

const surfaceOf = (inks: Uint8Array, palette: Uint16Array, { hasStone }: GroundParts): number => {
  if (isSand(inks)) return hasStone ? SURFACE.sand : SURFACE.plainSand;
  const id = KNOWN.get(pictureMark(inks)) ?? 0, growth = GROWTH_INKS.get(id);
  if (growth) return palette[growth.ink] === growth.color ? id : 0;
  return hasStone || id === SURFACE.forestFloor ? id : 0;
};

export { surfaceOf };
