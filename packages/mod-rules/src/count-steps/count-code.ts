/* @layer packages @kind logic */
import { joined } from './joined';
import { lebOf } from './leb-of';
import { skipOperands } from './skip-operands';
import { takeStep } from './take-step';
import { takeStepsForBytes } from './take-steps-for-bytes';
import { BULK_COPY, BULK_FILL, OP, TYPE_I32 } from './wasm.constants';
import { wasmCursor } from './wasm-cursor';
import type { CounterPlace, WasmCursor, WasmSection } from './count-steps.type';

const localsOf = (cursor: WasmCursor, groups: number): number => {
  let locals = 0;
  for (let left = groups; left > 0; left -= 1) {
    locals += cursor.number();
    cursor.skip(1);
  }
  return locals;
};

const isBulkMove = (bytes: Uint8Array, op: number, at: number): boolean =>
  op === OP.bulk && (bytes[at] === BULK_COPY || bytes[at] === BULK_FILL);

const countBody = (bytes: Uint8Array, cursor: WasmCursor, global: number, parameters: number): Uint8Array => {
  const end = cursor.number() + cursor.at();
  const groups = cursor.number();
  const groupsStart = cursor.at();
  const spare = parameters + localsOf(cursor, groups);
  let from = cursor.at();
  const parts: (Uint8Array | number[])[] = [lebOf(groups + 1), bytes.subarray(groupsStart, from), [1, TYPE_I32], takeStep(global)];
  const insert = (orders: number[], at: number): void => {
    parts.push(bytes.subarray(from, at), orders);
    from = at;
  };
  while (cursor.at() < end) {
    const at = cursor.at();
    const op = cursor.byte();
    if (isBulkMove(bytes, op, cursor.at())) insert(takeStepsForBytes(global, spare), at);
    skipOperands(cursor, op);
    if (op === OP.loop) insert(takeStep(global), cursor.at());
  }
  const body = joined([...parts, bytes.subarray(from, end)]);
  return joined([lebOf(body.length), body]);
};

const countCode = (bytes: Uint8Array, code: WasmSection, { global, parameters }: CounterPlace): Uint8Array => {
  const cursor = wasmCursor(bytes, code.start);
  const bodies = Array.from({ length: cursor.number() }, (_, index) => countBody(bytes, cursor, global, parameters[index] ?? 0));
  return joined([lebOf(bodies.length), ...bodies]);
};

export { countCode };
