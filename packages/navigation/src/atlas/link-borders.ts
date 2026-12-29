/* @layer bridge-wasm @kind logic */
import type { AtlasBorder } from '@rotp/game-data/world-atlas';
import type { AtlasPlace } from './atlas-graph.type';
import { BORDER_COST, BORDER_REACH, CELL_PX, STEPS } from './atlas.constants';
import type { GraphParts, LinkPlace } from './graph-parts.type';
import { valueAt } from './value-at';

const beyond = (node: number, look: (reach: number) => number, placeAt: readonly number[]): number | undefined =>
  Array.from({ length: BORDER_REACH }, (_none, nth) => look(nth + 1)).find((far) => far >= 0 && placeAt[far] !== placeAt[node]);

const linkBorder = ([direction, line, first, last]: AtlasBorder, place: AtlasPlace, { grid, edges, placeAt }: GraphParts): void => {
  const { nodes, span, origin: [x, y], isDarkWorld } = place;
  const [down, right] = STEPS[direction];
  const passage = edges.passageOf({ kind: 'border', way: null });
  for (let along = first; along <= last; along += 1) {
    const [row, column] = down === 0 ? [along, line] : [line, along];
    const from = valueAt(nodes, row * span + column, -1);
    if (from < 0) continue;
    const to = beyond(from, (reach) => grid.at(isDarkWorld, y / CELL_PX + row + down * reach, x / CELL_PX + column + right * reach), placeAt);
    if (to !== undefined) edges.add({ from, to, cost: BORDER_COST, passage });
  }
};

const linkBorders: LinkPlace = ({ borders = [] }, place, parts) => borders.forEach((border) => linkBorder(border, place, parts));

export { linkBorders };
