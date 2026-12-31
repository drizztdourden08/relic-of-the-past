/* @layer bridge-wasm @kind logic */
import { diceOf, floodRoles, ROLE, SURFACE_BYTES } from '../ground-surfaces';
import type { SurfaceStep } from '../ground-surfaces';
import { DICE_SPAN, ROCK_INKS, STONE_CODE, STONE_PX, STONE_SHARES } from './ground-walls.constants';
import type { WallDraft } from './ground-walls.type';

interface StoneShape {
  middle: readonly [x: number, y: number];
  slant: number;
  isLow: boolean;
  isCrown: boolean;
}

const shadeOf = (share: number): number => {
  if (share < STONE_SHARES.darker) return STONE_CODE.darker;
  return share > STONE_SHARES.lighter ? STONE_CODE.lighter : 0;
};

const codeStones = ({ width, entries, bytes, from: [left, top] }: WallDraft): SurfaceStep => {
  const share = (at: number, turn: number): number => diceOf(left + (at % width) + turn * 4096, top + Math.floor(at / width)) / DICE_SPAN;
  const shapeOf = (piece: Int32Array): StoneShape => {
    const first = piece[0] ?? 0, face = share(first, 1), isFaced = piece.length >= STONE_PX.faced;
    const middle = [0, 0] satisfies [number, number];
    for (const at of piece) {
      middle[0] += (at % width) / piece.length;
      middle[1] += Math.floor(at / width) / piece.length;
    }
    return { middle, slant: (Math.floor(share(first, 2) * 3) - 1) * STONE_SHARES.slant, isLow: isFaced && face < STONE_SHARES.low, isCrown: isFaced && face > STONE_SHARES.crown };
  };
  const faceAt = (at: number, { middle: [x, y], slant, isLow, isCrown }: StoneShape): number => {
    if (entries[at] === ROCK_INKS.lip) return isCrown ? STONE_CODE.crown : 0;
    return isLow && Math.floor(at / width) - y + ((at % width) - x) * slant > STONE_SHARES.slant ? STONE_CODE.low : 0;
  };
  return floodRoles({
    width, bytes,
    isWanted: (role) => role === ROLE.roundLit,
    mayPass: () => true,
    onPiece: (piece) => {
      if (piece.length < STONE_PX.least || piece.length > STONE_PX.most) return;
      const shape = shapeOf(piece), shade = shadeOf(share(piece[0] ?? 0, 0));
      for (const at of piece) bytes[at * SURFACE_BYTES + 2] = STONE_CODE.plain + shade + faceAt(at, shape);
    },
  });
};

export { codeStones };
