/* @layer renderer-lib @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { assets, roms } from '@rotp/roms';
import { romRelease } from './rom-release';

const findReleaseRom = async (files: FileStore, language: string): Promise<Uint8Array | null> => {
  for (const romFile of await roms.listRoms(files)) {
    const bytes = await assets.readRomBytes(files, romFile);
    if (bytes && (await romRelease(bytes))?.language === language) return bytes;
  }
  return null;
};

export { findReleaseRom };
