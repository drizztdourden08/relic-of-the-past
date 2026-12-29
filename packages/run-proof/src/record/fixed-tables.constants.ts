/* @layer shared-run @kind constants */
const FIXED_TABLE_BYTES = 0x10000;

const FIXED_TABLE_OF: ReadonlyMap<string, string> = new Map([
  ['WasmLoadExtraGlyphs', 'WasmExtraGlyphTable'],
  ['WasmLoadLetterBank', 'WasmLetterBankTable'],
]);

export { FIXED_TABLE_BYTES, FIXED_TABLE_OF };
