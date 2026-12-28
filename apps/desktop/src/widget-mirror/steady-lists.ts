/* @layer renderer-app @kind logic */
import type { NamedLists } from './widget-mirror.type';

const sameList = (a: readonly string[] | undefined, b: readonly string[] | undefined): boolean =>
  b !== undefined && a?.length === b.length && a.every((entry, at) => entry === b[at]);

const steadyLists = <T extends NamedLists>(): ((next: T) => T) => {
  let kept: T | null = null;
  return (next) => {
    const last = kept;
    if (last !== null && Object.keys(next).every((key) => sameList(next[key], last[key]))) return last;
    kept = next;
    return next;
  };
};

export { steadyLists };
