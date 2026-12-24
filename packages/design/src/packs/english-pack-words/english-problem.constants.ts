/* @layer renderer-components @kind constants */
import { MSUL_MANIFEST_NAME } from '@rotp/hub-contracts';
import type { PackReadReason } from '../pack-read-error';

const ENGLISH_PROBLEMS: Record<PackReadReason, string> = {
  'character-damaged': 'This character pack could not be read. The file may be damaged.',
  'tracks-missing': `This pack has no ${MSUL_MANIFEST_NAME}, so its tracks cannot be listed.`,
  'tracks-too-large': `This pack's ${MSUL_MANIFEST_NAME} is too large to read.`,
  'tracks-unreadable': `This pack's ${MSUL_MANIFEST_NAME} is not a manifest this version can read.`,
  'file-missing': 'This file is not in the pack.',
  'file-too-large': 'Too large to preview.',
};

export { ENGLISH_PROBLEMS };
