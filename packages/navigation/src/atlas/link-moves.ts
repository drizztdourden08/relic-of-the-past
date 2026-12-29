/* @layer bridge-wasm @kind logic */
import { JUMP_COST } from './atlas.constants';
import type { LinkPlace } from './graph-parts.type';
import { valueAt } from './value-at';

const linkMoves: LinkPlace = ({ moves = [] }, { nodes }, { edges }) => {
  const jump = edges.passageOf({ kind: 'jump', way: null });
  for (const [source, target, cost] of moves) {
    const [from, to] = [valueAt(nodes, source, -1), valueAt(nodes, target, -1)];
    if (from >= 0 && to >= 0) edges.add({ from, to, cost, passage: cost === JUMP_COST ? jump : 0 });
  }
};

export { linkMoves };
