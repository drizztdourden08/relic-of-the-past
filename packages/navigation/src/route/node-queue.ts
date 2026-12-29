/* @layer bridge-wasm @kind logic */
import type { NodeQueue } from './node-queue.type';

const nodeQueue = (): NodeQueue => {
  const lanes: (number[] | undefined)[] = [];
  let at = 0;
  return {
    push: (cost, node) => (lanes[cost] ??= []).push(node),
    pop: () => {
      while (at < lanes.length) {
        const node = lanes[at]?.pop();
        if (node !== undefined) return [at, node];
        lanes[at] = undefined;
        at += 1;
      }
      return null;
    },
  };
};

export { nodeQueue };
