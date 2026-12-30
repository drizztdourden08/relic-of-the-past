/* @layer bridge-wasm @kind constants */
const SAVE_BYTES = 0x500;
const COVER_HEAD = 4;
const PATH_FIELD_EXPORTS = { field: 'WasmPathWalkField', grid: 'WasmPathWalkGrid' } as const;

const FORM_LINK = 2;

export { COVER_HEAD, FORM_LINK, PATH_FIELD_EXPORTS, SAVE_BYTES };
