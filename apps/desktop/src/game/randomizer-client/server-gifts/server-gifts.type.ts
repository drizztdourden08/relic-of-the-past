/* @layer bridge-wasm @kind types */
import type { ApNetworkItem } from '@drizztdourden08/brock-randomizer/archipelago';

interface ServerGiftsState {
  slot: number | null;
  items: ApNetworkItem[];
  counted: number;
  listeners: Set<() => void>;
}

export type { ServerGiftsState };
