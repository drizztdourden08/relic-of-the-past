/* @layer renderer-lib @kind types */
import type { StoreApi } from 'zustand';

interface MirroredStore {
  name: string;
  read: () => Readonly<Record<string, unknown>>;
  write: (packed: Readonly<Record<string, unknown>>) => void;
  watch: (listener: () => void) => () => void;
}

interface MirrorParams<S, K extends keyof S & string> {
  name: string;
  store: Pick<StoreApi<S>, 'getState' | 'setState' | 'subscribe'>;
  keys: readonly K[];
  mask?: (data: Pick<S, K>) => Partial<Record<K, unknown>>;
}

type MirrorGroup = 'look' | 'menus' | 'navigation';

interface PackedSet { set: unknown[] }

export type { MirrorGroup, MirrorParams, MirroredStore, PackedSet };
