/* @layer bridge-wasm @kind logic */
import { NAME_LENGTH } from '../../save-file/offline-player-name.constants';
import { readU16, readU8 } from '../wasm-call';
import { DEATHS_AT, NOT_FINISHED, USED_AT } from './file-select.constants';
import type { SaveFileView } from './file-select.type';

const decodeSaveFile = (heap: Uint8Array, at: number): SaveFileView => {
  const deaths = readU16(heap, at + DEATHS_AT);
  const [isUsed = 0, hearts = 0, sword = 0, shield = 0, mail = 0, gloves = 0] = Array.from(
    { length: 6 }, (_, i) => readU8(heap, at + USED_AT + i),
  );
  return {
    name: Array.from({ length: NAME_LENGTH }, (_, i) => readU16(heap, at + i * 2)),
    isUsed: isUsed === 1,
    hearts,
    deaths: deaths === NOT_FINISHED ? null : deaths,
    sword, shield, mail, gloves,
  };
};

export { decodeSaveFile };
