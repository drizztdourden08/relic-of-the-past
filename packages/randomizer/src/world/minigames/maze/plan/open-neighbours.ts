/* @layer shared-game @kind logic */
import { neighbourCells } from './neighbour-cells';
import { passageBetween } from './passage-between';

const openNeighbours = (cells: ReadonlySet<number>, open: ReadonlySet<number>, cell: number): number[] =>
  neighbourCells(cells, cell).filter((next) => open.has(passageBetween(cell, next)));

export { openNeighbours };
