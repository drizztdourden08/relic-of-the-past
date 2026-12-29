/* @layer renderer-stores @kind logic */
import type { DrawnPiece } from '@rotp/play-modes';

const createPieceFeed = () => {
  const listeners = new Set<() => void>();
  let piece: DrawnPiece | null = null;

  return {
    now: (): DrawnPiece | null => piece,
    set: (next: DrawnPiece | null): void => {
      piece = next;
      listeners.forEach((listener) => listener());
    },
    subscribe: (listener: () => void): (() => void) => {
      listeners.add(listener);
      return () => { listeners.delete(listener); };
    },
  };
};

export { createPieceFeed };
