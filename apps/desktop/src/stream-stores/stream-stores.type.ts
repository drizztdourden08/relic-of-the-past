/* @layer renderer-lib @kind types */
import type { StoreApi } from 'zustand';
import type { DeliveryEntry } from '@app/game/delivery-queue';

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

interface DeliveryRows { pending: readonly DeliveryEntry[]; delivering: DeliveryEntry | null }

type Stamped = { timestamp: number } | null;

export type { DeliveryRows, MirrorGroup, MirrorParams, MirroredStore, PackedSet, Stamped };
