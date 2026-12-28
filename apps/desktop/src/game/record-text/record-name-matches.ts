/* @layer renderer-app @kind logic */
import { namesOfRecord } from './names-of-record';
import type { NamedRecord, RecordKind } from './record-text.type';

const recordNameMatches = (kind: RecordKind, record: NamedRecord, query: string): boolean => {
  const needle = query.trim().toLowerCase();
  return needle === '' || namesOfRecord(kind, record).some((name) => name.toLowerCase().includes(needle));
};

export { recordNameMatches };
