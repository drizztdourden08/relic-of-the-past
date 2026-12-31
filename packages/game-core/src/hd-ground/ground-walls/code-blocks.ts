/* @layer bridge-wasm @kind logic */
import { diceOf, floodRoles, ROLE, SURFACE_BYTES } from '../ground-surfaces';
import type { SurfaceStep } from '../ground-surfaces';
import { BLOCK_CODE, BLOCK_SHARES, DICE_SPAN, FLOOR_FILL_INK, ROOM_WALL, STONE_PX } from './ground-walls.constants';
import type { RoomWallDraft } from './ground-walls.type';

const shadeOf = (share: number): number => {
  if (share < BLOCK_SHARES.darker) return BLOCK_CODE.darker;
  return share > BLOCK_SHARES.lighter ? BLOCK_CODE.lighter : BLOCK_CODE.plain;
};

const codeBlocks = ({ width, entries, bytes }: RoomWallDraft): SurfaceStep => {
  const isOutside = (at: number): boolean => (entries[at] ?? 0) >= FLOOR_FILL_INK;
  const meetsOutside = (at: number): boolean => at >= width && at < entries.length - width && [1, -1, width, -width].some((step) => isOutside(at + step));
  const codeOf = (piece: Int32Array): number => {
    if (piece.some(meetsOutside)) return BLOCK_CODE.left;
    if (piece.length > STONE_PX.most) return BLOCK_CODE.wide;
    const first = piece[0] ?? 0;
    return piece.length < STONE_PX.faced ? BLOCK_CODE.small : shadeOf(diceOf(first % width, Math.floor(first / width)) / DICE_SPAN);
  };
  return floodRoles({
    width, bytes,
    isWanted: (role) => role > ROLE.block && role <= ROLE.block + ROOM_WALL.last - ROOM_WALL.first,
    mayPass: () => true,
    onPiece: (piece) => {
      const code = codeOf(piece);
      for (const at of piece) bytes[at * SURFACE_BYTES + 2] = code;
    },
  });
};

export { codeBlocks };
