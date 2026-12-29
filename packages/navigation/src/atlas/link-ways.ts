/* @layer bridge-wasm @kind logic */
import type { LinkPlace } from './graph-parts.type';
import { valueAt } from './value-at';

const linkWays: LinkPlace = ({ ways }, { nodes }, { edges, needs, nodeAt }) => {
  for (const way of ways) {
    const { kind, cost, needs: asked = [] } = way;
    const [from, to] = [valueAt(nodes, way.from, -1), nodeAt(way.to, way.land)];
    if (from < 0 || to < 0) continue;
    edges.add({ from, to, cost, need: needs.numberOf(asked), passage: edges.passageOf({ kind, way }) });
  }
};

export { linkWays };
