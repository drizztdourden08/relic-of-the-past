/* @layer bridge-wasm @kind types */
interface StormClock {
  last: number;
  round: number;
}

interface Flash {
  strength: number;
  side: number;
}

interface Pulse {
  start: number;
  peak: number;
  rise: number;
  fall: number;
}

export type { Flash, Pulse, StormClock };
