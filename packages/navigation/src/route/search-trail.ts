/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import { nodeQueue } from './node-queue';
import { NOT_REACHED } from './route.constants';
import type { SearchTrail } from './search-run.type';

const searchTrail = (count: number): SearchTrail => {
  const cost = new Uint32Array(count).fill(NOT_REACHED);
  const before = new Int32Array(count).fill(-1);
  const by = new Int16Array(count);
  const queue = nodeQueue();
  return {
    reach: (node, price, source, passage) => {
      if (price >= valueAt(cost, node)) return;
      cost[node] = price;
      before[node] = source;
      by[node] = passage;
      queue.push(price, node);
    },
    next: () => {
      let found = queue.pop();
      while (found && found[0] !== cost[found[1]]) found = queue.pop();
      return found && { spent: found[0], node: found[1] };
    },
    traceBack: ({ node: end, spent }) => {
      const nodes: number[] = [];
      for (let node = end; node >= 0; node = valueAt(before, node, -1)) nodes.push(node);
      nodes.reverse();
      return { nodes, by: nodes.map((node) => valueAt(by, node)), cost: spent };
    },
  };
};

export { searchTrail };
