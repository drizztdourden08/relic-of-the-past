/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { GroundKinds } from '../ground-kinds';
import { isLooseBlock } from '../ground-spikes';
import type { TileMark } from './live-ground.type';

const movesBlocksOnly = ({ entries, width, height }: GroundKinds, known: TileMark, now: TileMark): boolean => {
  if (known.inks !== now.inks || known.words.length !== now.words.length) return false;
  const cols = width / TILE_PX, cells = cols * (height / TILE_PX);
  const inkAt = (cell: number): number => entries[(Math.floor(cell / cols) * width + (cell % cols)) * TILE_PX] ?? 0;
  for (let at = 0; at < now.words.length; at += 1) {
    if (now.words[at] !== known.words[at] && !isLooseBlock(inkAt(at % cells))) return false;
  }
  return true;
};

export { movesBlocksOnly };
