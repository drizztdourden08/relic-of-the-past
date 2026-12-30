/* @layer bridge-wasm @kind types */
interface FoundSpot {
  x: number;
  y: number;
  radius: number;
  bottom: number;
}

type Dot = (x: number, y: number) => void;

export type { Dot, FoundSpot };
