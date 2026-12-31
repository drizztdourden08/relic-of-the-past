/* @layer packages @kind types */
interface Owned<T> {
  owner: string;
  item: T;
}

interface OwnedRegistry<T> {
  add: (owner: string, items: readonly T[]) => void;
  dropOwner: (owner: string) => void;
  list: () => readonly Owned<T>[];
  subscribe: (listener: () => void) => () => void;
}

export type { Owned, OwnedRegistry };
