/* @layer renderer-lib @kind logic */
import { SHOWN_MS } from '../stream-feed.constants';
import type { Book, BookAttach, Stop } from '../stream-feed.type';

const createBook = <T extends { id: string }>(attach: BookAttach<T>, shownMs: number | null = SHOWN_MS): Book<T> => {
  const listeners = new Set<() => void>();
  const timers = new Set<ReturnType<typeof setTimeout>>();
  const state: { entries: readonly T[]; detach: Stop | null } = { entries: [], detach: null };
  const tell = (): void => listeners.forEach((listener) => listener());
  const expire = (ids: ReadonlySet<string>): void => {
    const timer = setTimeout(() => {
      timers.delete(timer);
      state.entries = state.entries.filter((entry) => !ids.has(entry.id));
      tell();
    }, shownMs ?? 0);
    timers.add(timer);
  };
  const edit = (change: (entries: readonly T[]) => readonly T[]): void => {
    const before = new Set(state.entries.map((entry) => entry.id));
    const next = change(state.entries);
    if (next === state.entries) return;
    state.entries = next;
    const added = new Set(next.map((entry) => entry.id).filter((id) => !before.has(id)));
    if (shownMs !== null && added.size > 0) expire(added);
    tell();
  };
  const close = (): void => {
    state.detach?.();
    state.detach = null;
    timers.forEach((timer) => clearTimeout(timer));
    timers.clear();
    state.entries = [];
  };
  return {
    current: () => state.entries,
    watch: (listener) => {
      listeners.add(listener);
      state.detach ??= attach(edit);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) close();
      };
    },
  };
};

export { createBook };
