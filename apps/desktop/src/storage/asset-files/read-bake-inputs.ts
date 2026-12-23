/* @layer renderer-lib @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { addNameVariants, readLanguageSets } from '@rotp/languages';
import type { SetBakeInput } from '@rotp/languages';
import { assets } from '@rotp/roms';
import { log } from '@app/log-bus';
import { namePackUses } from '@app/profiles/storage/name-pack-uses';
import type { BakeInputs } from './asset-files.type';
import { ensureRomFonts } from './ensure-rom-fonts';
import { gameRomBytes } from './game-rom-bytes';

const warn = (message: string): void => log.app(message, 'warn');

const withNameVariants = async (files: FileStore, inputs: SetBakeInput[], romFile: string): Promise<SetBakeInput[]> => {
  try {
    return await addNameVariants(files, inputs, await namePackUses(files, romFile), warn);
  } catch (err) {
    warn(`Names packs left out of the bake: ${err instanceof Error ? err.message : String(err)}`);
    return inputs;
  }
};

const readBakeInputs = async (files: FileStore, romFile: string): Promise<BakeInputs | null> => {
  const picked = await assets.readRomBytes(files, romFile);
  if (!picked) return null;
  const romBytes = await gameRomBytes(files, picked);
  await ensureRomFonts(files, romBytes);
  const languages = await withNameVariants(files, await readLanguageSets(files), romFile);
  const supplementRoms = await assets.readSupplementRoms(files);
  return { romBytes, supplementRoms, languages };
};

export { readBakeInputs };
