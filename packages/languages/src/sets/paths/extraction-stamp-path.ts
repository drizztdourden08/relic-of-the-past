/* @layer shared-storage @kind logic */
import { EXTRACTION_STAMP_FILE } from '@rotp/asset-extraction';
import { setFilePath } from './set-file-path';

const extractionStampPath = (id: string): string => setFilePath(id, EXTRACTION_STAMP_FILE);

export { extractionStampPath };
