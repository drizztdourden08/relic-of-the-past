/* @layer bridge-wasm @kind type */
import type { Sleeper } from './places.type';

type Sleepers = {
  at: (place: number) => Sleeper | undefined;
  copy: (place: number, needed: readonly number[], frame: number) => Sleeper | null;
  release: (place: number) => void;
  free: (index: number) => void;
};

export type { Sleepers };
