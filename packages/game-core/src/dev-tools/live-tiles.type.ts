/* @layer bridge-wasm @kind types */
interface LiveTiles {
  floors: Uint8Array[];
  blocks: Uint16Array | null;
}

export type { LiveTiles };
