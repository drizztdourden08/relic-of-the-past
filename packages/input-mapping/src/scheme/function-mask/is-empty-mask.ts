/* @layer shared-input @kind logic */
import type { FunctionMask } from './function-mask.type';

const isEmptyMask = ({ dpad, pause, map, menu, slots }: FunctionMask): boolean =>
  dpad === 0 && slots.length === 0 && ![pause, map, ...Object.values<boolean>(menu)].includes(true);

export { isEmptyMask };
