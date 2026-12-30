/* @layer renderer-lib @kind logic */
import type { RunContext } from '@rotp/game-data';

const without = <T>(byCheck: ReadonlyMap<string, T> | undefined, untold: ReadonlySet<string>): ReadonlyMap<string, T> =>
  new Map([...(byCheck ?? [])].filter(([id]) => !untold.has(id)));

const prizesKept = (run: RunContext, untold: ReadonlySet<string>): RunContext => {
  if (untold.size === 0) return run;
  return { ...run, untold, placedItems: without(run.placedItems, untold), foreignItems: without(run.foreignItems, untold) };
};

export { prizesKept };
