/* @layer bridge-wasm @kind types */
interface PieceFire {
  seed: number;
  wide: number;
  tall: number;
  below: number;
  size: number;
  lean: number;
  isRow: boolean;
  driftAt: (seconds: number) => readonly [x: number, y: number];
}

interface PieceKind {
  count: number;
  first: number;
  seconds: readonly [least: number, most: number];
  rest: number;
}

interface PieceSet {
  hearts: number;
  bodies: PieceKind;
  wisps: PieceKind;
  smokes: PieceKind;
  sparks: PieceKind;
}

interface Life {
  age: number;
  seconds: number;
  pick: (one: number) => number;
}

type Piece = readonly [x: number, y: number, across: number, along: number, heat: number, turn: number, bend: number];

type Spark = readonly [x: number, y: number, size: number, light: number];

export type { Life, Piece, PieceFire, PieceKind, PieceSet, Spark };
