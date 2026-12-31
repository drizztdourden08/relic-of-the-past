/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import { FNV, TILE_TURNS } from './ground-surfaces.constants';

const isBefore = (one: Uint8Array, other: Uint8Array): boolean => {
  const at = one.findIndex((ink, pixel) => ink !== other[pixel]);
  return at >= 0 && (one[at] ?? 0) < (other[at] ?? 0);
};

const pictureMark = (inks: Uint8Array): string => {
  const turned = TILE_TURNS.map(([x, y]) => inks.map((_, at) => inks[(Math.floor(at / TILE_PX) ^ y) * TILE_PX + ((at % TILE_PX) ^ x)] ?? 0));
  const first = turned.reduce((least, next) => (isBefore(next, least) ? next : least));
  return String(first.reduce((mark, ink) => Math.imul(mark ^ ink, FNV.step), FNV.start) >>> 0);
};

export { pictureMark };
