/* @layer electron-main @kind logic */
import type { RomData } from '@rotp/asset-extraction';
import {
  addNameVariants, compileBake, extractRomPack, keepRomLanguage, languages, readLanguageSets, romSetInput,
} from '@rotp/languages';
import type { BakedLanguages, SetBakeInput } from '@rotp/languages';
import { namePackUses } from '@app/profiles/storage/name-pack-uses';
import type { FileStore } from '@drizztdourden08/brock-core';
import { createNodeFileStore } from '../lib/node-file-store';
import { logToRenderer } from '../lib/renderer-log';

const warn = (message: string): void => logToRenderer('app', 'warn', message);

const withNameVariants = async (files: FileStore, inputs: SetBakeInput[], romFile: string): Promise<SetBakeInput[]> => {
  try {
    return await addNameVariants(files, inputs, await namePackUses(files, romFile), warn);
  } catch (err) {
    warn(`Names packs left out of the bake: ${err instanceof Error ? err.message : String(err)}`);
    return inputs;
  }
};

const loadCompiledLanguages = async (rom: RomData, romFile: string): Promise<BakedLanguages> => {
  const files = createNodeFileStore();
  const romLanguage = extractRomPack(rom);
  await keepRomLanguage(files, romLanguage);
  const lacking = await languages.missingRomFonts(files);
  if (lacking.length > 0) {
    warn(`Language sets on ${lacking.join(', ')} skipped: that base font is missing. Import that language's ROM first.`);
  }
  const inputs = await withNameVariants(files, await readLanguageSets(files), romFile);
  return compileBake(inputs, romSetInput(romLanguage), warn);
};

export { loadCompiledLanguages };
