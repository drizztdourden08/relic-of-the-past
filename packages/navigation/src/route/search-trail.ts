/* @layer bridge-wasm @kind logic */
import { valueAt } from '../atlas';
import { nodeQueue } from './node-queue';
import { LAYERS } from './room-state.constants';
import { NOT_REACHED } from './route.constants';
import type { SearchTrail } from './search-run.type';
import { spotAt } from './search-spot';

const searchTrail = (count: number): SearchTrail => {
  const spots = count * LAYERS;
  const cost = new Uint32Array(spots).fill(NOT_REACHED);
  const before = new Int32Array(spots).fill(-1);
  const by = new Int16Array(spots);
  const queue = nodeQueue();
  return {
    reach: (spot, price, source, passage) => {
      if (price >= valueAt(cost, spot)) return;
      cost[spot] = price;
      before[spot] = source;
      by[spot] = passage;
      queue.push(price, spot);
    },
    next: () => {
      let found = queue.pop();
      while (found && found[0] !== cost[found[1]]) found = queue.pop();
      if (!found) return null;
      const [spent, spot] = found;
      return { spent, spot, ...spotAt(count, spot) };
    },
    traceBack: ({ spot: end, spent }) => {
      const trail: number[] = [];
      for (let spot = end; spot >= 0; spot = valueAt(before, spot, -1)) trail.push(spot);
      trail.reverse();
      return { nodes: trail.map((spot) => spot % count), by: trail.map((spot) => valueAt(by, spot)), cost: spent };
    },
  };
};

export { searchTrail };
