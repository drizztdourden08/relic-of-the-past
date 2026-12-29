/* @layer renderer-stores @kind types */
interface MapMemoryState {
  memory: string | null;
  remember: (memory: string | null) => void;
}

export type { MapMemoryState };
