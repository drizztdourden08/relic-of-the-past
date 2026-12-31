/* @layer bridge-wasm @kind types */
interface TimeStep {
  time: number;
  dayMinutes: number;
  isPlaying: boolean;
}

interface GameTime {
  tick: (step: TimeStep) => number;
  hours: () => number;
  seed: () => number;
}

interface TimeKeeper {
  read: () => number | null;
  write: (units: number) => void;
  isWaiting: () => boolean;
  seed: () => number;
}

export type { GameTime, TimeKeeper };
