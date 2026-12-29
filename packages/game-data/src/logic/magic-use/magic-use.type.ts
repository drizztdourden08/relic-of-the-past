/* @layer shared-game @kind types */
type MagicLevel = 0 | 1 | 2;

interface MagicDrain {
  amount: number;
  frames: number;
}

interface MagicUse {
  start: number;
  drain: MagicDrain | null;
}

interface MagicCost {
  start: readonly [number, number, number];
  drain?: {
    amount: readonly [number, number, number];
    frames: readonly [number, number, number];
  };
  trueQuarter?: MagicUse;
}

export type { MagicCost, MagicDrain, MagicLevel, MagicUse };
