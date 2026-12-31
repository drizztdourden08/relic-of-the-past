/* @layer bridge-wasm @kind logic */
import { PIECE_TEXELS } from './pieces.constants';
import type { PieceSet } from './pieces.type';

const setCounts = ({ hearts, bodies, wisps, smokes, sparks }: PieceSet): { pieces: number; sparks: number; texels: number } => {
  const pieces = hearts + bodies.count + wisps.count + smokes.count;
  return { pieces, sparks: sparks.count, texels: pieces * PIECE_TEXELS + sparks.count };
};

export { setCounts };
