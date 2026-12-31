/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../../shadow-casting/area-tiles';
import type { GroundKinds } from '../ground-kinds';
import { isLooseBlock } from '../ground-spikes';
import type { TileMark } from './live-ground.type';

const movesBlocksOnly = ({ entries, width, height }: GroundKinds, known: TileMark, now: TileMark): boolean => {
  if (known.inks !== now.inks) return false;
  const cols = width / TILE_PX, cells = cols * (height / TILE_PX);
  const inkAt = (cell: number): number => entries[(Math.floor(cell / cols) * width + (cell % cols)) * TILE_PX] ?? 0;
  return now.words.every((word, at) => word === known.words[at] || isLooseBlock(inkAt(at % cells)));
};

export { movesBlocksOnly };
