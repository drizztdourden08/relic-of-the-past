/* @layer bridge-wasm @kind logic */
import { FLYING_TILE_PATTERNS, flyingTileCells } from '@rotp/features';
import type { FlyingTilePattern } from '@rotp/features';
import { FRAMES_PER_WAIT_STEP } from './flying-tiles.constants';

const layoutBytes = (rows: readonly string[], waits: readonly number[]): number[] => {
  const cells = flyingTileCells(rows);
  const wait = (index: number): number => (index === 0 ? 0 : waits[(index - 1) % waits.length] ?? 0);
  return [
    cells.length,
    ...cells.map(({ x, y }) => x | (y << 4)),
    ...cells.map((_, index) => Math.round(wait(index) / FRAMES_PER_WAIT_STEP)),
  ];
};

const patternBytes = ({ wide, narrow, waits }: FlyingTilePattern): number[] =>
  [...layoutBytes(wide, waits), ...layoutBytes(narrow, waits)];

const flyingTileTable = (): Uint8Array => Uint8Array.from(FLYING_TILE_PATTERNS.flatMap(patternBytes));

export { flyingTileTable };
