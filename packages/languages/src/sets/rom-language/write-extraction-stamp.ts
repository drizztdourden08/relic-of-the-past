/* @layer shared-storage @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { writeJson } from '@drizztdourden08/brock-core';
import type { ExtractionStamp } from '@rotp/asset-extraction';
import { extractionStampPath } from '../paths';
import { ROM_LANGUAGE_READER_VERSION } from './extract-rom-pack.constants';

const writeExtractionStamp = async (files: FileStore, id: string): Promise<void> => {
  const stamp: ExtractionStamp = { version: ROM_LANGUAGE_READER_VERSION };
  await writeJson(files, extractionStampPath(id), stamp);
};

export { writeExtractionStamp };
