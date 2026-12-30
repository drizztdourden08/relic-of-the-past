/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';

const FNV_START = 2166136261, FNV_STEP = 16777619, LAST = TILE_PX - 1;
const TURNS = [[0, 0], [LAST, 0], [0, LAST], [LAST, LAST]] as const;

const isBefore = (one: Uint8Array, other: Uint8Array): boolean => {
  const at = one.findIndex((ink, pixel) => ink !== other[pixel]);
  return at >= 0 && (one[at] ?? 0) < (other[at] ?? 0);
};

const pictureMark = (inks: Uint8Array): string => {
  const turned = TURNS.map(([x, y]) => inks.map((_, at) => inks[(Math.floor(at / TILE_PX) ^ y) * TILE_PX + ((at % TILE_PX) ^ x)] ?? 0));
  const first = turned.reduce((least, next) => (isBefore(next, least) ? next : least));
  return String(first.reduce((mark, ink) => Math.imul(mark ^ ink, FNV_STEP), FNV_START) >>> 0);
};

export { pictureMark };
