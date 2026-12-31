/* @layer packages @kind logic */
import { lebOf } from './leb-of';
import { OP, TYPE_NOTHING } from './wasm.constants';

const takeStep = (global: number): number[] => [
  OP.globalGet, ...lebOf(global), OP.i32Const, 1, OP.i32Subtract, OP.globalSet, ...lebOf(global),
  OP.globalGet, ...lebOf(global), OP.i32Const, 0, OP.i32Less, OP.if, TYPE_NOTHING, OP.unreachable, OP.end,
];

export { takeStep };
