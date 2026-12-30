/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../area-tiles';
import type { AreaPixels } from '../area-tiles';
import { COMMON_GROUND, LOWEST_CLIFF, NEVER_ON_FACES, RARE_GROUND } from './height-scene.constants';
import type { CliffSides, LevelCell } from './height-scene.type';

const groundEntries = ({ cols, width, entries, palette, isInk }: AreaPixels, tiles: readonly LevelCell[], { low, high }: CliffSides, known: ReadonlySet<number>): Set<number> => {
  const onGround = new Float64Array(256), onFaces = new Float64Array(256);
  const count = (cell: number, into: Float64Array): void => {
    const start = Math.floor(cell / cols) * TILE_PX * width + (cell % cols) * TILE_PX;
    for (let row = start; row < start + TILE_PX * width; row += width) {
      for (let at = row; at < row + TILE_PX; at += 1) into[entries[at] ?? 0] = (into[entries[at] ?? 0] ?? 0) + 1;
    }
  };
  const ofColor = (counts: Float64Array, color: number): number => counts.reduce((sum, value, entry) => ((palette[entry] ?? 0) === color ? sum + value : sum), 0);
  const isInside = (cell: number): boolean => [cell - 1, cell + 1, cell - cols, cell + cols].every((next) => tiles[next] === 'cliff');
  let plain = 1, faces = 1;
  for (const [cell, tile] of tiles.entries()) {
    if (typeof tile === 'number') {
      count(cell, onGround);
      plain += TILE_PX * TILE_PX;
    } else if (tile === 'cliff' && (high[cell] ?? 0) - (low[cell] ?? 0) >= LOWEST_CLIFF && isInside(cell)) {
      count(cell, onFaces);
      faces += TILE_PX * TILE_PX;
    }
  }
  const isGround = (color: number): boolean => {
    const below = ofColor(onGround, color) / plain, above = ofColor(onFaces, color) / faces;
    return below > (above < NEVER_ON_FACES ? RARE_GROUND : Math.max(COMMON_GROUND, above));
  };
  return new Set([...known, ...Array.from(palette.keys()).filter((entry) => entry > 0 && isInk[entry] !== 1 && isGround(palette[entry] ?? 0))]);
};

export { groundEntries };
