/* @layer packages @kind logic */
import { countCode } from './count-code';
import { importedGlobals } from './imported-globals';
import { joined } from './joined';
import { lebOf } from './leb-of';
import { parametersOf } from './parameters-of';
import { sectionsOf } from './sections-of';
import { COUNTER_NAME, EXPORT_GLOBAL, MUTABLE, OP, SECTION, TYPE_I32, WASM_HEAD } from './wasm.constants';
import { wasmCursor } from './wasm-cursor';
import type { WasmSection } from './count-steps.type';

const withOneMore = (bytes: Uint8Array, section: WasmSection, entry: number[]): Uint8Array => {
  const cursor = wasmCursor(bytes, section.start);
  const count = cursor.number();
  return joined([lebOf(count + 1), bytes.subarray(cursor.at(), section.end), entry]);
};

const countSteps = (bytes: Uint8Array): Uint8Array<ArrayBuffer> => {
  const sections = sectionsOf(bytes);
  const find = (id: number): WasmSection => {
    const section = sections.find((one) => one.id === id);
    if (section === undefined) throw new Error(`The wasm file has no part ${id}.`);
    return section;
  };
  const global = importedGlobals(bytes, sections.find(({ id }) => id === SECTION.imports)) + wasmCursor(bytes, find(SECTION.globals).start).number();
  const parameters = parametersOf(bytes, find(SECTION.types), find(SECTION.functions));
  const name = [...new TextEncoder().encode(COUNTER_NAME)];
  const changed: Readonly<Record<number, (section: WasmSection) => Uint8Array>> = {
    [SECTION.globals]: (section) => withOneMore(bytes, section, [TYPE_I32, MUTABLE, OP.i32Const, 0, OP.end]),
    [SECTION.exports]: (section) => withOneMore(bytes, section, [...lebOf(name.length), ...name, EXPORT_GLOBAL, ...lebOf(global)]),
    [SECTION.code]: (section) => countCode(bytes, section, { global, parameters }),
  };
  const parts = sections.map((section) => {
    const body = changed[section.id]?.(section) ?? bytes.subarray(section.start, section.end);
    return joined([[section.id], lebOf(body.length), body]);
  });
  return joined([bytes.subarray(0, WASM_HEAD), ...parts]);
};

export { countSteps };
