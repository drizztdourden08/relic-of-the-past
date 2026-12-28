/* @layer renderer-app @kind logic */
type Lists = Readonly<Record<string, readonly string[]>>;

const sameList = (a: readonly string[], b: readonly string[]): boolean =>
  a.length === b.length && a.every((entry, at) => entry === b[at]);

const steadyLists = <T extends Lists>(): ((next: T) => T) => {
  let kept: T | null = null;
  return (next) => {
    const last = kept;
    if (last !== null && Object.keys(next).every((key) => sameList(next[key], last[key]))) return last;
    kept = next;
    return next;
  };
};

export { steadyLists };
