/* @layer bridge-wasm @kind types */
interface StreamPicture {
  data: Uint8Array;
  pitch: number;
  width: number;
  height: number;
  serial: number;
}

interface StreamFrame extends StreamPicture {
  inputs: number;
  song: number;
}

export type { StreamFrame, StreamPicture };
