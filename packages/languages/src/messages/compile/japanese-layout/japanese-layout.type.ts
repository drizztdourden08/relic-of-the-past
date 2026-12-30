/* @layer shared-game @kind types */
interface Stripe {
  address: number;
  isVertical: boolean;
  repeats: number;
  words: readonly number[];
}

interface Label { top: readonly number[]; bottom: readonly number[] }

interface LabelPlace { row: number; column: number; palette: number }

interface SetTiles {
  digits: readonly { top: number; bottom: number }[];
  dot: number;
  back: number;
  forward: number;
  end: Label;
}

interface SetCell { kind: 'none' | 'back' | 'forward' | 'end' | 'letter'; tile: number; row: number; column: number }

interface GridLetter { tile: number; row: number; column: number }

export type { GridLetter, Label, LabelPlace, SetCell, SetTiles, Stripe };
