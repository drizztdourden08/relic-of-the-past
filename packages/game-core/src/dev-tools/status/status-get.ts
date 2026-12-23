/* @layer bridge-wasm @kind logic */
import type { DevCore } from '../dev-tools.type';
import { readStatus } from './read-status';
import { resolveStatus } from './resolve-status';
import { STATUS_ENTRIES } from './status-entries';
import type { StatusValue } from './status.type';

type StatusGetOutcome =
  | { ok: true; values: StatusValue[] }
  | { ok: false; error: string; nearMatches: readonly string[] };

/**
 * Reads a status by name, or every fixed status of the table when no name is given.
 * Parametric names: `room:<index>`, `overworld:<index>`, `event:<check id, name or bit>`.
 */
const statusGet = (core: DevCore, name?: string): StatusGetOutcome => {
  if (name === undefined || name.trim() === '') {
    return { ok: true, values: STATUS_ENTRIES.map((entry) => readStatus(core, entry)) };
  }
  const lookup = resolveStatus(name);
  if ('nearMatches' in lookup) {
    return { ok: false, error: `no status is called '${name}': use one of the near matches`, nearMatches: lookup.nearMatches };
  }
  return { ok: true, values: [readStatus(core, lookup.entry)] };
};

export { statusGet };
export type { StatusGetOutcome };
