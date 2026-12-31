/* @layer bridge-wasm @kind logic */
import { bodyPiece } from './body-piece';
import { heartLives } from './heart-lives';
import { heartPiece } from './heart-piece';
import { livesOf } from './lives-of';
import type { Life, Piece, PieceFire, PieceSet, Spark } from './pieces.type';
import { rooted } from './rooted';
import { smokePiece } from './smoke-piece';
import { sparkPiece } from './spark-piece';
import { wispPiece } from './wisp-piece';

const pieceTexels = (made: Piece | null, fire: PieceFire): number[] => {
  if (!made) return [0, 0, 0, 0, 0, 0, 0, 0];
  const [x, y, across, along, heat, turn, bend] = rooted(made, fire);
  return [x, y, across, along, heat, Math.cos(turn), Math.sin(turn), bend];
};

const firePieces = (fire: PieceFire, time: number, { hearts, bodies, wisps, smokes, sparks }: PieceSet): number[] => {
  const of = <Made>(make: (life: Life, one: PieceFire) => Made, lives: (Life | null)[]): (Made | null)[] => lives.map((life) => (life ? make(life, fire) : null));
  const { seed, below, size } = fire;
  const pieces = [...heartLives(hearts, seed, time).map((life) => heartPiece(life, fire)), ...of(bodyPiece, livesOf(bodies, seed, time)), ...of(wispPiece, livesOf(wisps, seed, time)), ...of(smokePiece, livesOf(smokes, seed, time))];
  const flying: (Spark | null)[] = of(sparkPiece, livesOf(sparks, seed, time));
  return [...pieces.flatMap((piece) => pieceTexels(piece, fire)), ...flying.flatMap((spark) => (spark ? [spark[0], spark[1] + below * size, spark[2], spark[3]] : [0, 0, 0, 0]))];
};

export { firePieces };
