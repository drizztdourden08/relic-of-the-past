/* @layer packages @kind logic */
const LEB_BITS = 7;
const LEB_VALUE = 0x7f;
const LEB_MORE = 0x80;

const WASM_HEAD = 8;
const FUNCTION_TYPE = 0x60;
const MUTABLE = 1;
const TYPE_I32 = 0x7f;
const TYPE_NOTHING = 0x40;

const SECTION = { types: 1, imports: 2, functions: 3, globals: 6, exports: 7, code: 10 } as const;
const IMPORT = { function: 0, table: 1, memory: 2, global: 3 } as const;
const EXPORT_GLOBAL = 3;

const OP = {
  unreachable: 0x00, block: 0x02, loop: 0x03, if: 0x04, end: 0x0b, branchTable: 0x0e, callIndirect: 0x11, returnCallIndirect: 0x13,
  selectTyped: 0x1c, localGet: 0x20, localTee: 0x22, globalGet: 0x23, globalSet: 0x24, firstMemory: 0x28, lastMemory: 0x3e,
  memorySize: 0x3f, memoryGrow: 0x40, i32Const: 0x41, i64Const: 0x42, f32Const: 0x43, f64Const: 0x44,
  i32Less: 0x48, firstPlain: 0x45, lastPlain: 0xc4, i32Subtract: 0x6b, i32ShiftRight: 0x76, bulk: 0xfc,
} as const;

const PLAIN_OPS: ReadonlySet<number> = new Set([0x00, 0x01, 0x05, OP.end, 0x0f, 0x1a, 0x1b, 0xd1]);
const ONE_NUMBER_OPS: ReadonlySet<number> = new Set([
  OP.block, OP.if, 0x0c, 0x0d, 0x10, 0x12, 0x20, 0x21, 0x22, 0x23, 0x24, 0x25, 0x26, OP.i32Const, OP.i64Const, 0xd0, 0xd2,
]);

const BULK_COPY = 10;
const BULK_FILL = 11;
const BULK_NUMBERS: Readonly<Record<number, number>> = {
  0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 2, 9: 1, [BULK_COPY]: 2, [BULK_FILL]: 1, 12: 2, 13: 1, 14: 2, 15: 1, 16: 1, 17: 1,
};

const F32_BYTES = 4;
const F64_BYTES = 8;

const COUNTER_NAME = 'stepsLeft';
const BULK_BYTES_SHIFT = 8;

export {
  BULK_BYTES_SHIFT, BULK_COPY, BULK_FILL, BULK_NUMBERS, COUNTER_NAME, EXPORT_GLOBAL, F32_BYTES, F64_BYTES, FUNCTION_TYPE, IMPORT,
  LEB_BITS, LEB_MORE, LEB_VALUE, MUTABLE, ONE_NUMBER_OPS, OP, PLAIN_OPS, SECTION, TYPE_I32, TYPE_NOTHING, WASM_HEAD,
};
