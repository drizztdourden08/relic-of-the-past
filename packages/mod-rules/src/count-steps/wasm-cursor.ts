/* @layer packages @kind logic */
import { LEB_BITS, LEB_MORE, LEB_VALUE } from './wasm.constants';
import type { WasmCursor } from './count-steps.type';

const wasmCursor = (bytes: Uint8Array, start: number): WasmCursor => {
  let at = start;
  const byte = (): number => {
    const value = bytes[at];
    if (value === undefined) throw new Error('The wasm file ends too early.');
    at += 1;
    return value;
  };
  const number = (): number => {
    let value = 0;
    for (let shift = 1; ; shift *= 2 ** LEB_BITS) {
      const part = byte();
      value += (part & LEB_VALUE) * shift;
      if ((part & LEB_MORE) === 0) return value;
    }
  };
  const skipNumber = (): void => { while ((byte() & LEB_MORE) !== 0); };
  const skip = (count: number): void => { at += count; };
  return { byte, number, skipNumber, skip, at: () => at };
};

export { wasmCursor };
