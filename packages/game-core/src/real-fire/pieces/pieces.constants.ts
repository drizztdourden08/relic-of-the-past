/* @layer bridge-wasm @kind constants */
import type { PieceKind } from './pieces.type';

const HEARTS = { count: 4, first: 80, seconds: 1.5, spread: 0.7 } as const;
const BODIES: PieceKind = { count: 9, first: 0, seconds: [0.7, 1.4], rest: 0.12 };
const WISPS: PieceKind = { count: 4, first: 20, seconds: [0.7, 1.25], rest: 0.3 };
const SMOKES: PieceKind = { count: 3, first: 40, seconds: [1.3, 2.3], rest: 0.25 };
const SPARKS: PieceKind = { count: 7, first: 60, seconds: [0.7, 1.9], rest: 0.45 };
const PIECE_COUNT = HEARTS.count + BODIES.count + WISPS.count + SMOKES.count;
const PIECE_TEXELS = 2;
const ROW_TEXELS = PIECE_COUNT * PIECE_TEXELS + SPARKS.count;
const LEAST_ACROSS = 0.75;
const LITTLE_FIRE = 3;
const FREE_FROM = 0.5;
const UNDER_LINE = 2.5;
const HASH = { step: 127.1, turn: 311.7, factor: 43758.5453 } as const;

export { BODIES, FREE_FROM, HASH, HEARTS, LEAST_ACROSS, LITTLE_FIRE, PIECE_COUNT, ROW_TEXELS, SMOKES, SPARKS, UNDER_LINE, WISPS };
