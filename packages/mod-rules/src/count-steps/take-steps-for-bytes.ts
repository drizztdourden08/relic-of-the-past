/* @layer packages @kind logic */
import { lebOf } from './leb-of';
import { BULK_BYTES_SHIFT, OP } from './wasm.constants';

const takeStepsForBytes = (global: number, spare: number): number[] => [
  OP.localTee, ...lebOf(spare), OP.globalGet, ...lebOf(global), OP.localGet, ...lebOf(spare),
  OP.i32Const, BULK_BYTES_SHIFT, OP.i32ShiftRight, OP.i32Subtract, OP.globalSet, ...lebOf(global),
];

export { takeStepsForBytes };
