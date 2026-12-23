/* @layer bridge-wasm @kind types */

interface StatusRule {
  exportName: string;
  args: (value: number) => number[];
}

interface StatusEntry {
  name: string;
  offset: number;
  width: 1 | 2;
  mask?: number;
  about: string;
  rule?: StatusRule;
}

type StatusLookup = { entry: StatusEntry } | { nearMatches: readonly string[]; ambiguous?: boolean };

interface StatRow {
  name: string;
  offset: number | null | undefined;
  about: string;
  exportName?: string;
  width?: 1 | 2;
}

type StatusGetOutcome =
  | { ok: true; values: StatusValue[] }
  | { ok: false; error: string; nearMatches: readonly string[] };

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

export type { StatRow, StatusEntry, StatusGetOutcome, StatusLookup, StatusRule, StatusSetOutcome, StatusValue };
