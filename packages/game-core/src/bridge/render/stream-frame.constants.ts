/* @layer bridge-wasm @kind constants */
const STREAM_FRAME_AT = { pixels: 0, pitch: 4, width: 8, height: 12, serial: 16, inputs: 20 } as const;
const STREAM_FRAME_INFO_BYTES = 24;

export { STREAM_FRAME_AT, STREAM_FRAME_INFO_BYTES };
