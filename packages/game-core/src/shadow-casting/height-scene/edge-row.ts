/* @layer bridge-wasm @kind logic */
import type { EdgePoint } from '../../shadow-casting-types';

const edgeRow = (edge: readonly EdgePoint[], across: number): number => {
  const at = edge.findIndex(([x]) => x >= across), [toX, toY] = edge[at] ?? edge.at(-1) ?? [0, 0], [fromX, fromY] = edge[at - 1] ?? [toX, toY];
  return toX === fromX ? toY : fromY + ((toY - fromY) * (across - fromX)) / (toX - fromX);
};

export { edgeRow };
