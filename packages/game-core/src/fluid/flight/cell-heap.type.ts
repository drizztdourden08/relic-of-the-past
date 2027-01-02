/* @layer bridge-wasm @kind types */
interface CellHeap {
  push: (cell: number) => void;
  pop: () => { cell: number; cost: number } | null;
}

export type { CellHeap };
