/* @layer renderer-lib @kind logic */
import { toast } from '@drizztdourden08/tessera/composites';
import { log } from '@app/log-bus';
import { textOf } from '@app/shell/text-bridge';
import { palaceNow } from './palace-now';
import { palaceStateProblem } from './palace-state-problem';
import { STATE_TOAST_ID } from './seed-palace.constants';

const refusesPalaceState = (state: ArrayBuffer): boolean => {
  const problem = palaceStateProblem(state, palaceNow());
  if (problem === null) {
    toast.dismiss(STATE_TOAST_ID);
    return false;
  }
  const message = textOf(problem);
  log.error(`[LoadState] Refusing the state: ${message}`);
  toast({ id: STATE_TOAST_ID, message, variant: 'danger', duration: 0 });
  return true;
};

export { refusesPalaceState };
