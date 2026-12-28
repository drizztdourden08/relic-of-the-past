/* @layer bridge-wasm @kind logic */
import type { WalkField } from '@rotp/game-core';
import type { NodeFinder } from './walk-routes.type';

const nodeFinder = ({ nodes, span }: WalkField): NodeFinder => {
  const cells = new Map(nodes
    .filter(({ fell }) => !fell)
    .map((node) => [(node.floor * span + node.row) * span + node.col, node] as const));
  return (row, col, floor) => (row < 0 || col < 0 || row >= span || col >= span
    ? null
    : cells.get((floor * span + row) * span + col) ?? null);
};

export { nodeFinder };
