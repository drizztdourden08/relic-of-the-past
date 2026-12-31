/* @layer packages @kind logic */
import { FILES_REMEMBERED } from './file-memories.constants';
import type { FileMemories, FileMemory } from './file-memories.type';

const fileMemories = (known: readonly FileMemory[]): FileMemories => {
  let files = known;
  return {
    files: () => files,
    of: (checksum) => files.find((one) => one.checksum === checksum)?.mods ?? null,
    keep: (checksum, mods) => { files = [{ checksum, mods }, ...files.filter((one) => one.checksum !== checksum)].slice(0, FILES_REMEMBERED); },
  };
};

export { fileMemories };
