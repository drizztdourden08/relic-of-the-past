/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { setFromPack } from '../messages';
import { packFromExtracted, writeExtractionPayload } from './pack';
import type { ExtractedPack } from './types';
import { writeExtractionStamp } from './rom-language';
import { saveSet, writeRomFont } from './write';

const writePack = async (files: FileStore, pack: ExtractedPack): Promise<void> => {
  await writeExtractionPayload(files, pack);
  if (pack.script !== 'japanese') await writeRomFont(files, pack.code, { fontData: pack.fontData, fontWidth: pack.fontWidth });
  await saveSet(files, setFromPack(packFromExtracted(pack), pack.screens, pack.script));
  await writeExtractionStamp(files, pack.code);
};

export { writePack };
