/* @layer renderer-lib @kind logic */
import { packValue } from './pack-value';
import type { MirrorParams, MirroredStore } from './stream-stores.type';

const mapped = (data: object, change: (value: unknown) => unknown): Record<string, unknown> =>
  Object.fromEntries(Object.entries(data).map(([key, value]) => [key, change(value)]));

const mirrorStore = <S extends object, K extends keyof S & string>({ name, store, keys, mask }: MirrorParams<S, K>): MirroredStore => {
  const pick = (): Pick<S, K> => {
    const state = store.getState();
    return Object.fromEntries(keys.map((key) => [key, state[key]])) as unknown as Pick<S, K>;
  };
  return {
    name,
    read: () => {
      const data = pick();
      return mapped({ ...data, ...mask?.(data) }, packValue.pack);
    },
    write: (packed) => store.setState(mapped(packed, packValue.unpack) as unknown as Partial<S>),
    watch: (listener) => store.subscribe(listener),
  };
};

export { mirrorStore };
