/* @layer bridge-wasm @kind types */
type SramSlot = 0 | 1 | 2;

type SlotStatus = 'empty' | 'valid' | 'mirror-only' | 'damaged';

export type { SlotStatus, SramSlot };
