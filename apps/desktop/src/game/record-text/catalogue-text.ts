/* @layer renderer-app @kind logic */
import { msg } from '@drizztdourden08/brock-core/i18n';
import type { MessageKey } from '@drizztdourden08/brock-core/i18n';
import { textOf } from '@app/shell/text-bridge';
import { RECORD_CATALOGS } from './record-text.constants';
import type { OriginalTextOf } from './record-text.type';

const catalogueText: OriginalTextOf = (kind, id) => {
  const { namespace, table } = RECORD_CATALOGS[kind];
  const slot = `${id}.name`;
  return slot in table ? textOf(msg(`${namespace}:${slot}` as MessageKey)) : undefined;
};

export { catalogueText };
