/* @layer shared-input @kind logic */
import type { FunctionMask } from './function-mask.type';

const isEmptyMask = ({ dpad, pause, map, menu, slots }: FunctionMask): boolean => {
  const { confirm, cancel, prevScreen, nextScreen } = menu;
  return dpad === 0 && slots.length === 0 && ![pause, map, confirm, cancel, prevScreen, nextScreen].includes(true);
};

export { isEmptyMask };
