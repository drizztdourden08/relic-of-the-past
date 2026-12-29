/* @layer bridge-wasm @kind logic */
import type { AtlasThing } from '@rotp/game-data/world-atlas';
import { BODY } from './atlas.constants';
import type { LinkPlace } from './graph-parts.type';
import { valueAt } from './value-at';

const cellsUnder = ([, floor, top, left, rows, columns]: AtlasThing, span: number): number[] => {
  const isInside = (row: number, column: number): boolean => row >= 0 && column >= 0 && row < span && column < span;
  return Array.from({ length: rows * columns }, (_none, at) => [top + Math.floor(at / columns), left + (at % columns)] as const)
    .flatMap(([row, column]) => BODY.map(([down, right]) => [row - down, column - right] as const))
    .filter(([row, column]) => isInside(row, column))
    .map(([row, column]) => (floor * span + row) * span + column);
};

const cellNeeds: LinkPlace = ({ asks = [], things = [] }, { nodes, span }, { needs, need }) => {
  for (const [name, cells] of asks) {
    for (const node of cells.map((cell) => valueAt(nodes, cell, -1)).filter((found) => found >= 0)) {
      const known = needs.names[valueAt(need, node)];
      need[node] = needs.numberOf([known, name].filter((part): part is string => Boolean(part)));
    }
  }
  for (const obstacle of things) {
    const number = needs.numberOf([obstacle[0]]);
    for (const node of cellsUnder(obstacle, span).map((cell) => valueAt(nodes, cell, -1))) {
      if (node >= 0 && need[node] === 0) need[node] = number;
    }
  }
};

export { cellNeeds };
