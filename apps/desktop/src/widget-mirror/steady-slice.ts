/* @layer renderer-app @kind logic */
import type { SliceFact, SliceFacts } from './widget-mirror.type';

const sameFact = (a: SliceFact | undefined, b: SliceFact | undefined): boolean => {
  if (typeof a === 'number' || typeof b === 'number') return a === b;
  return b !== undefined && a?.length === b.length && a.every((entry, at) => entry === b[at]);
};

const steadySlice = <T extends SliceFacts>(): ((next: T) => T) => {
  let kept: T | null = null;
  return (next) => {
    const last = kept;
    if (last !== null && Object.keys(next).every((key) => sameFact(next[key], last[key]))) return last;
    kept = next;
    return next;
  };
};

export { steadySlice };
