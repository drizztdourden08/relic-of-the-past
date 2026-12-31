/* @layer packages @kind logic */
import type { ZipEntry } from '@rotp/hub-contracts';
import { refuseEntries } from '../archive/refuse-entries';
import { ModReadError } from '../read/mod-read-error';
import type { ModFileMap, ModFinding } from './mod-finding.type';

const entryOf = ([name, { length }]: readonly [string, Uint8Array]): ZipEntry => ({ name, method: 'store', offset: 0, compressedBytes: length, bytes: length });

const refusal = (file: string, entries: readonly ZipEntry[]): ModFinding[] => {
  try {
    refuseEntries(entries);
    return [];
  } catch (error) {
    if (!(error instanceof ModReadError)) throw error;
    return [{ level: 'error', file, problem: error.problem }];
  }
};

const fileFindings = (files: ModFileMap): ModFinding[] => {
  const entries = [...files].map(entryOf);
  const alone = entries.flatMap((entry) => refusal(entry.name, [entry]));
  return alone.length > 0 ? alone : refusal('', entries);
};

export { fileFindings };
