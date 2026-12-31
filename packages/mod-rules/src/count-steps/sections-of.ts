/* @layer packages @kind logic */
import { WASM_HEAD } from './wasm.constants';
import { wasmCursor } from './wasm-cursor';
import type { WasmSection } from './count-steps.type';

const sectionsOf = (bytes: Uint8Array): WasmSection[] => {
  const cursor = wasmCursor(bytes, WASM_HEAD);
  const sections: WasmSection[] = [];
  while (cursor.at() < bytes.length) {
    const id = cursor.byte();
    const length = cursor.number();
    sections.push({ id, start: cursor.at(), end: cursor.at() + length });
    cursor.skip(length);
  }
  return sections;
};

export { sectionsOf };
