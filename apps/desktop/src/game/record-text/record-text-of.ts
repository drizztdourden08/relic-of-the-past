/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import { textOf } from '@app/shell/text-bridge';
import { activeNameFor } from './active-name-for';
import { RECORD_CATALOGS } from './record-text.constants';
import type { RecordKind } from './record-text.type';

const recordText = (kind: RecordKind, id: string, fallback: string): string => {
  const active = activeNameFor(kind, id);
  if (active !== undefined) return active;
  const { namespace, table } = RECORD_CATALOGS[kind];
  const slot = `${id}.name`;
  if (!(slot in table)) return fallback;
  return textOf(msg(`${namespace}:${slot}` as MessageKey));
};

export { recordText };
