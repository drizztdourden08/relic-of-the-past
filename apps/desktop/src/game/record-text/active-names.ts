/* @layer renderer-app @kind logic */
import type { RecordKind } from './record-text.type';

type ActiveNames = ReadonlyMap<string, string>;

const NO_NAMES: ActiveNames = new Map();

const state: { names: ActiveNames } = { names: NO_NAMES };

const recordKey = (kind: RecordKind, id: string): string => `${kind}:${id}`;

const activeNameFor = (kind: RecordKind, id: string): string | undefined => state.names.get(recordKey(kind, id));

const setActiveNames = (next: ActiveNames): void => {
  state.names = next.size === 0 ? NO_NAMES : next;
};

export { NO_NAMES, activeNameFor, recordKey, setActiveNames };
export type { ActiveNames };
