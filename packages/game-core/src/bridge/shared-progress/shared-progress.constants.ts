/* @layer bridge-wasm @kind constants */
const READ_BYTES = 0x920;
const STEP_BYTES = 4;
const STEP_CODE = { or: 0, set: 1, add: 2 } as const;

export { READ_BYTES, STEP_BYTES, STEP_CODE };
