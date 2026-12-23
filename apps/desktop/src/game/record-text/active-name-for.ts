/* @layer renderer-app @kind logic */
import { activeNamesState } from './active-names-state';
import { recordKey } from './record-key';
import type { RecordKind } from './record-text.type';

const activeNameFor = (kind: RecordKind, id: string): string | undefined => activeNamesState.names.get(recordKey(kind, id));

export { activeNameFor };
