/* @layer bridge-wasm @kind logic */
import { AIR, LADDER } from './snow-land.constants';

const ladderCells = (air: Uint8Array, attributes: Uint8Array, cols: number, levels: readonly unknown[]): void => {
  const endOf = (cell: number, way: number): number => {
    let end = cell;
    while (attributes[end] === LADDER.attribute && Math.abs(end - cell) < LADDER.widest) end += way;
    return end;
  };
  for (const [cell, attribute] of attributes.entries()) {
    if (attribute !== LADDER.attribute || typeof levels[cell] === 'number') continue;
    const left = endOf(cell, -1), right = endOf(cell, 1);
    if (levels[left] !== 'cliff' || levels[right] !== 'cliff') continue;
    air[cell] = AIR.ladder;
    if (attributes[cell - cols] !== LADDER.attribute) for (const post of [left, right]) air[post] = AIR.post;
  }
};

export { ladderCells };
