/* @layer bridge-wasm @kind constants */
const FIRST_EUROPEAN_CODE = 0x62;
const EUROPEAN_CODES: ReadonlySet<number> = new Set([0x08, 0x22, 0x3e, 0x5a]);
const THIN_STROKE_CODE = 0x5f;

export { EUROPEAN_CODES, FIRST_EUROPEAN_CODE, THIN_STROKE_CODE };
