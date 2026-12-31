/* @layer packages @kind logic */
import { BULK_NUMBERS, F32_BYTES, F64_BYTES, ONE_NUMBER_OPS, OP, PLAIN_OPS } from './wasm.constants';
import type { WasmCursor } from './count-steps.type';

const skipNumbers = (cursor: WasmCursor, count: number): void => {
  for (let left = count; left > 0; left -= 1) cursor.skipNumber();
};

const RARE_OPERANDS: Readonly<Record<number, (cursor: WasmCursor) => void>> = {
  [OP.branchTable]: (cursor) => { skipNumbers(cursor, cursor.number() + 1); },
  [OP.callIndirect]: (cursor) => { skipNumbers(cursor, 2); },
  [OP.returnCallIndirect]: (cursor) => { skipNumbers(cursor, 2); },
  [OP.selectTyped]: (cursor) => { cursor.skip(cursor.number()); },
  [OP.memorySize]: (cursor) => { cursor.skip(1); },
  [OP.memoryGrow]: (cursor) => { cursor.skip(1); },
  [OP.f32Const]: (cursor) => { cursor.skip(F32_BYTES); },
  [OP.f64Const]: (cursor) => { cursor.skip(F64_BYTES); },
  [OP.loop]: (cursor) => { cursor.skipNumber(); },
  [OP.bulk]: (cursor) => {
    const kind = cursor.number();
    const count = BULK_NUMBERS[kind];
    if (count === undefined) throw new Error(`Wasm order 0xfc ${kind} is not known.`);
    skipNumbers(cursor, count);
  },
};

const skipOperands = (cursor: WasmCursor, op: number): void => {
  if (PLAIN_OPS.has(op) || (op >= OP.firstPlain && op <= OP.lastPlain)) return;
  if (ONE_NUMBER_OPS.has(op)) { cursor.skipNumber(); return; }
  if (op >= OP.firstMemory && op <= OP.lastMemory) { skipNumbers(cursor, 2); return; }
  const skip = RARE_OPERANDS[op];
  if (skip === undefined) throw new Error(`Wasm order 0x${op.toString(16)} is not known.`);
  skip(cursor);
};

export { skipOperands };
