/* @layer renderer-lib @kind logic */
import type { CheckId, RunContext } from '@rotp/game-data';

const openedOnly = <T>(byCheck: ReadonlyMap<string, T> | undefined, opened: ReadonlySet<string>): ReadonlyMap<string, T> =>
  new Map([...(byCheck ?? [])].filter(([id]) => opened.has(id)));

const closedKept = (run: RunContext, opened: ReadonlySet<CheckId> | null): RunContext => {
  if (opened === null) return run;
  const { spheres: _spheres, placedItems, foreignItems, ...rest } = run;
  return { ...rest, hidesClosed: true, placedItems: openedOnly(placedItems, opened), foreignItems: openedOnly(foreignItems, opened) };
};

export { closedKept };
