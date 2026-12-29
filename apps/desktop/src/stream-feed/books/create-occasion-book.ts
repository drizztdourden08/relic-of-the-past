/* @layer renderer-lib @kind logic */
import type { OccasionBook, OccasionBookDeps, Stop } from '../stream-feed.type';

const createOccasionBook = <T>({ atRest, occasionNow, load, sources }: OccasionBookDeps<T>): OccasionBook<T> => {
  const listeners = new Set<() => void>();
  const state: { value: T; occasion: string; stops: Stop[] } = { value: atRest, occasion: '', stops: [] };
  const refresh = (): void => {
    const occasion = occasionNow();
    if (occasion === state.occasion) return;
    state.occasion = occasion;
    void load().then((value) => {
      if (state.occasion !== occasion) return;
      state.value = value;
      listeners.forEach((listener) => listener());
    });
  };
  const close = (): void => {
    state.stops.forEach((stop) => stop());
    Object.assign(state, { value: atRest, occasion: '', stops: [] });
  };
  return {
    current: () => state.value,
    watch: (listener) => {
      listeners.add(listener);
      if (listeners.size === 1) {
        state.stops = sources.map((watch) => watch(refresh));
        refresh();
      }
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) close();
      };
    },
  };
};

export { createOccasionBook };
