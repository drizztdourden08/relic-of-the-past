/* @layer bridge-wasm @kind types */
interface StreamFrame {
  data: Uint8Array;
  pitch: number;
  width: number;
  height: number;
  serial: number;
  inputs: number;
}

export type { StreamFrame };
