/* @layer renderer-app @kind logic */
import type { SharedStore } from '@drizztdourden08/brock-react';
import type { Watch } from './widget-mirror.type';

const sliceSource = <S>(read: () => S, watches: readonly Watch[]): SharedStore<S> => ({
  getState: read,
  subscribe: (listener) => {
    const tell = (): void => {
      const state = read();
      listener(state, state);
    };
    const stops = watches.map((watch) => watch(tell));
    return () => stops.forEach((stop) => stop());
  },
});

export { sliceSource };
