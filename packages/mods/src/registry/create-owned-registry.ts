/* @layer packages @kind logic */
import { firstRepeat } from '../manifest/first-repeat';
import type { Owned, OwnedRegistry } from './owned-registry.type';

const createOwnedRegistry = <T extends { id: string }>(): OwnedRegistry<T> => {
  const listeners = new Set<() => void>();
  let rows: readonly Owned<T>[] = [];

  const publish = (next: readonly Owned<T>[]): void => {
    rows = next;
    listeners.forEach((listener) => listener());
  };

  const add = (owner: string, items: readonly T[]): void => {
    const own = [...rows.filter((row) => row.owner === owner).map(({ item }) => item), ...items];
    const repeat = firstRepeat(own.map(({ id }) => id));
    if (repeat !== null) throw new Error(`${owner} adds "${repeat}" twice.`);
    if (items.length > 0) publish([...rows, ...items.map((item) => ({ owner, item }))]);
  };

  const dropOwner = (owner: string): void => {
    const left = rows.filter((row) => row.owner !== owner);
    if (left.length !== rows.length) publish(left);
  };

  const subscribe = (listener: () => void): (() => void) => {
    listeners.add(listener);
    return () => { listeners.delete(listener); };
  };

  return { add, dropOwner, list: () => rows, subscribe };
};

export { createOwnedRegistry };
