/* @layer renderer-app @kind logic */
import { arenaNameOf } from './arena-names';
import { recordText } from './record-text-of';
import type { NamedRecord, RecordKind } from './record-text.type';

const nameOf = (kind: RecordKind) => (record: NamedRecord): string =>
  arenaNameOf(record.id) ?? recordText(kind, record.id, record.name);

export { nameOf };
