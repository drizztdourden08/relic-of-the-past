/* @layer bridge-wasm @kind constants */
const NOTE = { message: 0, joined: 1, left: 2, listed: 3, caughtUp: 4 } as const;
const TO_ALL = 0xff;
const TO_LIST = 0xfe;

export { NOTE, TO_ALL, TO_LIST };
