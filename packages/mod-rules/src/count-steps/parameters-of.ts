/* @layer packages @kind logic */
import { FUNCTION_TYPE } from './wasm.constants';
import { wasmCursor } from './wasm-cursor';
import type { WasmSection } from './count-steps.type';

const parametersOf = (bytes: Uint8Array, types: WasmSection, functions: WasmSection): number[] => {
  const typeCursor = wasmCursor(bytes, types.start);
  const counts: number[] = [];
  for (let left = typeCursor.number(); left > 0; left -= 1) {
    if (typeCursor.byte() !== FUNCTION_TYPE) throw new Error('This wasm file has types that are not functions.');
    const parameters = typeCursor.number();
    typeCursor.skip(parameters);
    typeCursor.skip(typeCursor.number());
    counts.push(parameters);
  }
  const functionCursor = wasmCursor(bytes, functions.start);
  return Array.from({ length: functionCursor.number() }, () => counts[functionCursor.number()] ?? 0);
};

export { parametersOf };
