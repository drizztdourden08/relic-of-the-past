/* @layer bridge-wasm @kind logic */
interface NodeQueue {
  push: (cost: number, node: number) => void;
  pop: () => [cost: number, node: number] | null;
}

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
export type { NodeQueue };
