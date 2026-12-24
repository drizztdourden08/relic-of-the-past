/* @layer shared-storage @kind logic */
import type { RomData } from '@rotp/asset-extraction';
import { applyConversion, nameCatalog, planConversion } from '../../messages/names';
import { duplicateSet } from '../create';
import { exportRlang } from '../export-rlang';
import { writePack } from '../extract';
import { RLANG_EXTENSION } from '../rlang-format';
import { extractRomPack } from '../rom-language';
import { saveSet } from '../write';
import { memoryFiles } from './memory-files';
import type { ReadySetFile } from './ready-sets.type';

const readySetFile = async (rom: RomData): Promise<ReadySetFile> => {
  const files = memoryFiles();
  const pack = extractRomPack(rom);
  await writePack(files, pack);

  const language = pack.code;
  const id = `ready-${language}`;
  const copy = await duplicateSet(files, language, id, `${pack.description} (names as variables)`);
  await saveSet(files, applyConversion(copy, planConversion(copy, nameCatalog.all())).set);
  return { name: `${id}.${RLANG_EXTENSION}`, language, bytes: await exportRlang(files, id) };
};

export { readySetFile };
