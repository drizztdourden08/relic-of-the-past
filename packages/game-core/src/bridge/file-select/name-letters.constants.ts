/* @layer bridge-wasm @kind constants */
const FIRST_EUROPEAN_CODE = 0x62;
const EUROPEAN_CODES: ReadonlySet<number> = new Set([0x08, 0x22, 0x3e, 0x5a]);

export { EUROPEAN_CODES, FIRST_EUROPEAN_CODE };
