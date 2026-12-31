/* @layer renderer-app @kind constants */
import type { PicturePart } from '@rotp/features';

const PARTS_PREFIX = 'pictureParts.';
const PART_BASES: Partial<Record<PicturePart, readonly PicturePart[]>> = {
  roomWindows: ['roomLight'],
  roomCorners: ['roomLight'],
  addedLamps: ['roomLight'],
  waterWake: ['waterOpen', 'waterPools'],
  groundMoves: ['groundGrass'],
  groundShades: ['groundGrass', 'groundStone'],
};

export { PART_BASES, PARTS_PREFIX };
