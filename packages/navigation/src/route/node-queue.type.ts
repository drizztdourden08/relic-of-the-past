/* @layer bridge-wasm @kind types */
interface NodeQueue {
  push: (cost: number, node: number) => void;
  pop: () => [cost: number, node: number] | null;
}

export type { NodeQueue };
