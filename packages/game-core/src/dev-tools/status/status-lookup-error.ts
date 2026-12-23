/* @layer bridge-wasm @kind logic */
import type { StatusLookup } from './status.type';

const statusLookupError = (name: string, lookup: Exclude<StatusLookup, { entry: unknown }>): string =>
  lookup.ambiguous
    ? `'${name}' names ${lookup.nearMatches.length} statuses: pass the id of one of the near matches`
    : `no status is called '${name}': use one of the near matches`;

export { statusLookupError };
