/* @layer bridge-wasm @kind types */

interface StatusRule {
  exportName: string;
  args: (value: number) => number[];
}

interface StatusEntry {
  name: string;
  /** Offset in the save block of the file in play. */
  offset: number;
  width: 1 | 2;
  /** Set for a one-bit status: the bit inside the byte. */
  mask?: number;
  about: string;
  /** The game-side setter that also redoes what depends on the value. */
  rule?: StatusRule;
}

type StatusLookup = { entry: StatusEntry } | { nearMatches: readonly string[] };

interface StatusValue {
  name: string;
  value: number;
  hex: string;
  offset: number;
  width: 1 | 2;
  about: string;
}

interface StatusSetOutcome {
  ok: boolean;
  via: 'rule' | 'raw' | 'none';
  before?: StatusValue;
  after?: StatusValue;
  error?: string;
  nearMatches?: readonly string[];
}

export type { StatusEntry, StatusLookup, StatusRule, StatusSetOutcome, StatusValue };
