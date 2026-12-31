/* @layer packages @kind logic */
import { FILE_BYTES, HASH_PRIME, HASH_START, PLACE } from './game-places.constants';

const checksumOfFile = (game: Uint8Array): number => {
  let sum = HASH_START;
  for (const byte of game.subarray(PLACE.file, PLACE.file + FILE_BYTES)) sum = Math.imul(sum ^ byte, HASH_PRIME);
  return sum >>> 0;
};

export { checksumOfFile };
