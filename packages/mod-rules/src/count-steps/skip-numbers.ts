/* @layer packages @kind logic */
import type { WasmCursor } from './count-steps.type';

const skipNumbers = (cursor: WasmCursor, count: number): void => {
  for (let left = count; left > 0; left -= 1) cursor.skipNumber();
};

export { skipNumbers };
