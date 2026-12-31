/* @layer packages @kind logic */
import { IMPORT } from './wasm.constants';
import { wasmCursor } from './wasm-cursor';
import type { WasmCursor, WasmSection } from './count-steps.type';

const skipLimits = (cursor: WasmCursor): void => {
  const flags = cursor.number();
  cursor.skipNumber();
  if ((flags & 1) !== 0) cursor.skipNumber();
};

const skipImport = (cursor: WasmCursor, kind: number): void => {
  if (kind === IMPORT.function) cursor.skipNumber();
  else if (kind === IMPORT.global) cursor.skip(2);
  else if (kind === IMPORT.memory) skipLimits(cursor);
  else if (kind === IMPORT.table) {
    cursor.skip(1);
    skipLimits(cursor);
  } else throw new Error(`Import kind ${kind} is not known.`);
};

const importedGlobals = (bytes: Uint8Array, section: WasmSection | undefined): number => {
  if (section === undefined) return 0;
  const cursor = wasmCursor(bytes, section.start);
  let globals = 0;
  for (let left = cursor.number(); left > 0; left -= 1) {
    cursor.skip(cursor.number());
    cursor.skip(cursor.number());
    const kind = cursor.byte();
    if (kind === IMPORT.global) globals += 1;
    skipImport(cursor, kind);
  }
  return globals;
};

export { importedGlobals };
