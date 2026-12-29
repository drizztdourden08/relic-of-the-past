/* @layer bridge-wasm @kind logic */
import type { AtlasPlaceRecord } from '@rotp/game-data/world-atlas';
import type { AtlasPlace } from './atlas-graph.type';
import { STEPS, STEP_COST, SWIM_COST } from './atlas.constants';
import type { LinkPlace } from './graph-parts.type';
import { valueAt } from './value-at';

const nextCells = ({ walls = [] }: AtlasPlaceRecord, { span }: AtlasPlace): ((cell: number) => number[]) => {
  const shut = new Set(walls.map(([cell, direction]) => cell * STEPS.length + direction));
  const isInside = (row: number, column: number): boolean => row >= 0 && column >= 0 && row < span && column < span;
  return (cell) => {
    const [row, column] = [Math.floor((cell % (span * span)) / span), cell % span];
    return STEPS.flatMap(([down, right], direction) =>
      (isInside(row + down, column + right) && !shut.has(cell * STEPS.length + direction) ? [cell + down * span + right] : []));
  };
};

const linkSteps: LinkPlace = (record, place, { swims, edges }) => {
  const { nodes } = place;
  const cellsNextTo = nextCells(record, place);
  nodes.forEach((from, cell) => {
    if (from < 0) return;
    for (const next of cellsNextTo(cell)) {
      const to = valueAt(nodes, next, -1);
      if (to >= 0) edges.add({ from, to, cost: swims[to] ? SWIM_COST : STEP_COST });
    }
  });
};

export { linkSteps };
