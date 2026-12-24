/* @layer renderer-components @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import { FUNCTION_ACTION_LABELS } from '@rotp/features';
import type { TextOf } from './action-defs.type';
import { coreVerbDefs } from './core-verbs.constants';
import type { ClashNameOf } from './slot-clashes.type';

const clashName = (t: I18n['t'], text: TextOf): ClashNameOf => (other) => {
  if (other.kind === 'function') return text(FUNCTION_ACTION_LABELS[other.action]);
  return coreVerbDefs(t).find((verb) => verb.id === other.id)?.label ?? other.id;
};

export { clashName };
