/* @layer bridge-wasm @kind types */
type HeroPoseKind = 'guard' | 'charge' | 'bow';

interface HeroPosePicture {
  side: number;
  at: number;
  colors: Uint8ClampedArray<ArrayBuffer>;
  pieces: Uint8Array;
}

export type { HeroPoseKind, HeroPosePicture };
