/* @layer renderer-lib @kind logic */
import { packValue } from './pack-value';
import type { MirrorParams, MirroredStore } from './stream-stores.type';

const mapped = <T extends object>(data: object, change: (value: unknown) => unknown): T =>
  Object.fromEntries(Object.entries(data).map(([key, value]) => [key, change(value)])) as T;

const mirrorStore = <S extends object, K extends keyof S & string>({ name, store, keys, mask }: MirrorParams<S, K>): MirroredStore => {
  const pick = (): Pick<S, K> => {
    const state = store.getState();
    return Object.fromEntries(keys.map((key) => [key, state[key]])) as Pick<S, K>;
  };
  return {
    name,
    read: () => {
      const data = pick();
      return mapped({ ...data, ...mask?.(data) }, packValue.pack);
    },
    write: (packed) => store.setState(mapped<Partial<S>>(packed, packValue.unpack)),
    watch: (listener) => store.subscribe(listener),
  };
};

export { mirrorStore };
