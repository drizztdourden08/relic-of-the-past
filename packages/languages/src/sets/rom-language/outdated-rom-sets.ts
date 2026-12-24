/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { parseExtractionStamp } from '@rotp/asset-extraction';
import { extractionStampPath } from '../paths';
import { ROM_LANGUAGE_READER_VERSION } from './extract-rom-pack.constants';
import { isReadFromRom } from './is-read-from-rom';

const isReadByOlderReader = async (files: FileStore, id: string): Promise<boolean> =>
  parseExtractionStamp(await files.readText(extractionStampPath(id))) !== ROM_LANGUAGE_READER_VERSION;

const outdatedRomSets = async (files: FileStore): Promise<string[]> => {
  const outdated: string[] = [];
  for (const id of await files.list('languages')) {
    if (await isReadFromRom(files, id) && await isReadByOlderReader(files, id)) outdated.push(id);
  }
  return outdated;
};

export { outdatedRomSets };
