/* @layer bridge-wasm @kind types */
interface CutSpot {
  x: number;
  y: number;
}

interface Cut extends CutSpot {
  time: number;
}

interface Cuts {
  add: (spots: readonly CutSpot[], home: readonly [x: number, y: number], time: number) => void;
  at: (time: number) => readonly Cut[];
}

export type { Cut, Cuts, CutSpot };
