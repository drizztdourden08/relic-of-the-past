/* @layer shared-run @kind types */
interface CallPlayer {
  upTo: (tick: number) => void;
  nextTick: () => number;
}

export type { CallPlayer };
