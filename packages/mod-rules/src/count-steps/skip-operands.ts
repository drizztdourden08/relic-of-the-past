/* @layer packages @kind logic */
import { skipNumbers } from './skip-numbers';
import { RARE_OPERANDS } from './skip-operands.constants';
import { ONE_NUMBER_OPS, OP, PLAIN_OPS } from './wasm.constants';
import type { WasmCursor } from './count-steps.type';

const skipOperands = (cursor: WasmCursor, op: number): void => {
  if (PLAIN_OPS.has(op) || (op >= OP.firstPlain && op <= OP.lastPlain)) return;
  if (ONE_NUMBER_OPS.has(op)) { cursor.skipNumber(); return; }
  if (op >= OP.firstMemory && op <= OP.lastMemory) { skipNumbers(cursor, 2); return; }
  const skip = RARE_OPERANDS[op];
  if (skip === undefined) throw new Error(`Wasm order 0x${op.toString(16)} is not known.`);
  skip(cursor);
};

export { skipOperands };
