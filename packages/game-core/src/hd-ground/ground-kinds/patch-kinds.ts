/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { AreaTiles } from '../../shadow-casting/area-tiles';
import { SURFACE_BYTES } from '../ground-surfaces';
import { correctedIn } from './corrected-in';
import { PATCH_AROUND, PATCH_RIM } from './ground-kinds.constants';
import type { CellBox, GroundKinds } from './ground-kinds.type';
import { kindsInSteps } from './kinds-in-steps';

const grown = ({ left, top, right, bottom }: CellBox, by: number, { cols, rows }: AreaTiles): CellBox => ({
  left: Math.max(0, left - by), top: Math.max(0, top - by), right: Math.min(cols, right + by), bottom: Math.min(rows, bottom + by),
});

const patchKinds = (ground: GroundKinds, tiles: AreaTiles, changed: CellBox): CellBox => {
  const inner = grown(changed, PATCH_RIM, tiles), box = grown(changed, PATCH_AROUND, tiles), { stride } = tiles;
  const part: AreaTiles = { ...tiles, cols: box.right - box.left, rows: box.bottom - box.top, words: tiles.words.subarray(box.top * stride + box.left), corrected: correctedIn(tiles, box) };
  const next = kindsInSteps(part, ground.surface.parts, { ground, box });
  let fresh = next();
  while (!fresh) fresh = next();
  const wide = (inner.right - inner.left) * TILE_PX;
  for (let row = inner.top * TILE_PX; row < inner.bottom * TILE_PX; row += 1) {
    const from = (row - box.top * TILE_PX) * fresh.width + (inner.left - box.left) * TILE_PX, to = row * ground.width + inner.left * TILE_PX;
    ground.kinds.set(fresh.kinds.subarray(from, from + wide), to);
    ground.entries.set(fresh.entries.subarray(from, from + wide), to);
    if (ground.wallInks !== ground.entries) ground.wallInks.set(fresh.wallInks.subarray(from, from + wide), to);
    ground.clean.set(fresh.clean.subarray(from, from + wide), to);
    ground.surface.bytes.set(fresh.surface.bytes.subarray(from * SURFACE_BYTES, (from + wide) * SURFACE_BYTES), to * SURFACE_BYTES);
  }
  return inner;
};

export { patchKinds };
