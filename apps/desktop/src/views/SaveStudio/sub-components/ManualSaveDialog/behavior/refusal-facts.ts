/* @layer renderer-components @kind logic */
import type { ManualSaveRefusal } from '@app/game/save-studio-build';
import { FAILURE_KEYS, REASON_KEYS } from '../ManualSaveDialog.constants';
import type { RefusalFacts } from '../ManualSaveDialog.type';

/**
 * What a refusal shows. A position Link cannot stand on gives the teleport tool's reason and its
 * nearest valid position; any other refusal gives the failure with the tool's own line.
 */
const refusalFacts = ({ failure, detail, report }: ManualSaveRefusal): RefusalFacts => {
  const reason = report?.reason ?? null;
  const reasonKey = reason === null ? undefined : REASON_KEYS[reason];
  if (reasonKey === undefined) return { messageKey: FAILURE_KEYS[failure], suggestion: null, detail: detail ?? null };
  return { messageKey: reasonKey, suggestion: report?.suggestion ?? null, detail: null };
};

export { refusalFacts };
