/* @layer renderer-app @kind logic */
import type { RecordKind } from './record-text.type';

const recordKey = (kind: RecordKind, id: string): string => `${kind}:${id}`;

export { recordKey };
