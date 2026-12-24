/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import { textOf } from '@app/shell/text-bridge';
import { activeNameFor } from './active-name-for';
import { RECORD_CATALOGS } from './record-text.constants';
import { recordText } from './record-text-of';
import type { NamedRecord, RecordKind } from './record-text.type';

const catalogueText = (kind: RecordKind, id: string): string => {
  const { namespace, table } = RECORD_CATALOGS[kind];
  const slot = `${id}.name`;
  return slot in table ? textOf(msg(`${namespace}:${slot}` as MessageKey)) : '';
};

const recordNameMatches = (kind: RecordKind, record: NamedRecord, query: string): boolean => {
  const needle = query.trim().toLowerCase();
  if (needle === '' || record.name.toLowerCase().includes(needle)) return true;
  if (recordText(kind, record.id, record.name).toLowerCase().includes(needle)) return true;
  return activeNameFor(kind, record.id) !== undefined && catalogueText(kind, record.id).toLowerCase().includes(needle);
};

export { recordNameMatches };
