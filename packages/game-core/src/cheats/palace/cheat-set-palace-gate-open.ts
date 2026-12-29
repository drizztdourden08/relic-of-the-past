/* @layer bridge-wasm @kind logic */
import { numberCall } from '../../bridge/wasm-call';
import { numArgs } from '../../num-args';
import { cheatCategoryAllowed } from '../gate/cheat-category-allowed';

const cheatSetPalaceGateOpen = (open: boolean): boolean => {
  if (!cheatCategoryAllowed('stats')) return false;
  return numberCall('WasmSetPalaceGateOpen', 0, numArgs(open ? 1 : 0)) === 1;
};

export { cheatSetPalaceGateOpen };
