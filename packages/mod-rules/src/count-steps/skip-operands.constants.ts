/* @layer packages @kind constants */
import { skipNumbers } from './skip-numbers';
import { BULK_NUMBERS, F32_BYTES, F64_BYTES, OP } from './wasm.constants';
import type { WasmCursor } from './count-steps.type';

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

export { RARE_OPERANDS };
