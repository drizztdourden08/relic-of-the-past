/* @layer bridge-wasm @kind types */
interface TimeStep {
  time: number;
  dayMinutes: number;
  isPlaying: boolean;
}

interface GameTime {
  tick: (step: TimeStep) => number;
  hours: () => number;
}

interface TimeKeeper {
  read: () => number | null;
  write: (units: number) => void;
}

export type { GameTime, TimeKeeper, TimeStep };
