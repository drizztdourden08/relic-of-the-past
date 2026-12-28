/* @layer bridge-wasm @kind logic */
import { TILE_PX } from '../hand-play.constants';
import { LEDGE_NOTE, OPEN_COST, TERRAIN, THING_COST } from './obstacles.constants';
import type { CellTest, ObstacleQuery } from './obstacles.type';
import { thingLookup } from './thing-lookup';

const CELL_TILES = [[0, 0], [0, 1], [1, 0], [1, 1]] as const;
const SHUT = ['out', 'void'];

const cellEntry = ({ ground, isSolid, things }: ObstacleQuery): CellTest => {
  const { field, origin } = ground;
  const thingAt = thingLookup(things);
  return (floor, row, col) => {
    const cell = field.cellAt(floor, row, col);
    if (SHUT.includes(cell)) return null;
    const terrain = TERRAIN[cell];
    if (terrain) {
      const position = { x: origin.x + col * TILE_PX, y: origin.y + (row - 1) * TILE_PX };
      const opens = cell === 'ledge' ? LEDGE_NOTE : null;
      return { cost: terrain.cost, blockers: [{ kind: terrain.kind, needs: terrain.needs, has: terrain.needs ? false : null, position, opens }] };
    }
    if (cell !== 'wall') return { cost: OPEN_COST, blockers: [] };
    const solid = CELL_TILES.filter(([down, right]) => isSolid(floor, row + down, col + right));
    const blockers = solid.flatMap(([down, right]) => thingAt(floor, row + down, col + right) ?? []);
    return blockers.length < solid.length || solid.length === 0 ? null : { cost: THING_COST, blockers: [...new Set(blockers)] };
  };
};

export { cellEntry };
