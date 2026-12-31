/* @layer bridge-wasm @kind logic */
import { toast } from '@drizztdourden08/tessera/composites';
import { HANDED_BACK_TOAST_ID, MISSING_KEYS_TOAST_ID } from './missing-items.constants';

const forgetTold = (): void => {
  toast.dismiss(HANDED_BACK_TOAST_ID);
  toast.dismiss(MISSING_KEYS_TOAST_ID);
};

export { forgetTold };
