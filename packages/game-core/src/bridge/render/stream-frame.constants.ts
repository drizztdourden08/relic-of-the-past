/* @layer bridge-wasm @kind constants */
const STREAM_FRAME_AT = { pixels: 0, pitch: 4, width: 8, height: 12, serial: 16, inputs: 20, song: 24 } as const;
const STREAM_FRAME_INFO_BYTES = 28;

export { STREAM_FRAME_AT, STREAM_FRAME_INFO_BYTES };
