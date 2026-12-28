/* @layer bridge-wasm @kind constants */
import type { WalkCell } from '@rotp/game-core';

const OPEN_COST = 1;
const THING_COST = 40;
const WATER_COST = 60;
const LEDGE_COST = 400;
const PIT_COST = 900;
const FLOOR_CHANGE_COST = 8;

const TERRAIN: Readonly<Partial<Record<WalkCell, { kind: string; needs: string | null; cost: number }>>> = {
  'deep-water': { kind: 'deep-water', needs: 'Flippers', cost: WATER_COST },
  'ledge': { kind: 'ledge', needs: null, cost: LEDGE_COST },
  'pit': { kind: 'pit', needs: null, cost: PIT_COST },
};

const LEDGE_NOTE = 'Link only jumps down it, from the other side';

const FLOOR_CHANGE_CELLS: readonly WalkCell[] = ['stairs', 'ledge'];

const CELL_TILES = [[0, 0], [0, 1], [1, 0], [1, 1]] as const;
const CLOSED_CELLS: readonly WalkCell[] = ['out', 'void'];
const SINGLE_KINDS: readonly string[] = ['bush', 'pot'];

export {
  CELL_TILES, CLOSED_CELLS, FLOOR_CHANGE_CELLS, FLOOR_CHANGE_COST, LEDGE_NOTE, OPEN_COST, SINGLE_KINDS, TERRAIN, THING_COST,
};
