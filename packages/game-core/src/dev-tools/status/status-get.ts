/* @layer bridge-wasm @kind logic */
import type { DevCore } from '../dev-tools.type';
import { readStatus } from './read-status';
import { resolveStatus } from './resolve-status';
import { statusEntries } from './status-entries';
import { statusLookupError } from './status-lookup-error';
import type { StatusGetOutcome } from './status.type';

const statusGet = (core: DevCore, name?: string): StatusGetOutcome => {
  if (name === undefined || name.trim() === '') {
    return { ok: true, values: statusEntries.map((entry) => readStatus(core, entry)) };
  }
  const lookup = resolveStatus(name);
  if ('nearMatches' in lookup) {
    return { ok: false, error: statusLookupError(name, lookup), nearMatches: lookup.nearMatches };
  }
  return { ok: true, values: [readStatus(core, lookup.entry)] };
};

export { statusGet };
