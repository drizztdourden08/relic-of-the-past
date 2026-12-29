/* @layer renderer-app @kind logic */
import type { I18n } from '@drizztdourden08/brock-core/i18n';
import type { TouchEmit } from '@rotp/features';
import { emitLabel } from '@rotp/input-mapping';
import { DIRECTION_NAMES } from './emit-name.constants';

const emitName = (emit: TouchEmit, t: I18n['t']): string => {
  const direction = DIRECTION_NAMES[emit];
  return direction === undefined ? emitLabel(emit) : t(direction);
};

export { emitName };
