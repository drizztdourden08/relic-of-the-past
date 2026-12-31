/* @layer packages @kind logic */
import { CHECKSUM_START, FILE_BYTES, HIGH_BYTE, PLACE, WORD } from './game-places.constants';

const checksumOfFile = (game: Uint8Array): number => {
  let sum = CHECKSUM_START;
  for (let at = PLACE.file; at < PLACE.file + FILE_BYTES; at += 2) sum = (sum - ((game[at] ?? 0) | (game[at + 1] ?? 0) << HIGH_BYTE)) & WORD;
  return sum;
};

export { checksumOfFile };
