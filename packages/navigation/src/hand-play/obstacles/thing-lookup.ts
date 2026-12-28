/* @layer bridge-wasm @kind logic */
import type { WalkFloor } from '@rotp/game-core';
import type { TileThing, WayBlocker } from './obstacles.type';

const keyOf = (floor: WalkFloor, row: number, col: number): string => `${floor}:${row}:${col}`;

const thingLookup = (things: readonly TileThing[]): ((floor: WalkFloor, row: number, col: number) => WayBlocker | null) => {
  const tiles = new Map<string, WayBlocker>();
  for (const { floor, tile, rows, cols, blocker } of things) {
    for (let at = 0; at < rows * cols; at += 1) {
      const key = keyOf(floor, tile.row + Math.floor(at / cols), tile.col + (at % cols));
      if (!tiles.has(key)) tiles.set(key, blocker);
    }
  }
  return (floor, row, col) => tiles.get(keyOf(floor, row, col)) ?? null;
};

export { thingLookup };
