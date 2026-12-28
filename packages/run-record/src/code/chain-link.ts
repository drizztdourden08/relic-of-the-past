/* @layer shared-run @kind logic */
import type { RunLogEntry } from '../record/run-record.type';
import { canonicalJson } from './canonical-json';
import { sha256Hex } from './sha256-hex';

const chainLink = (previous: string, entry: Omit<RunLogEntry, 'link'>): string => {
  const { kind, detail, realMs, frames } = entry;
  return sha256Hex(`${previous}\n${canonicalJson({ kind, detail, realMs, frames })}`);
};

export { chainLink };
