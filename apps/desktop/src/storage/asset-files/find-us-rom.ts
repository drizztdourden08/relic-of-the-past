/* @layer renderer-lib @kind logic */
import type { FileStore } from '@drizztdourden08/brock-core';
import { GAME_ROM_LANGUAGE } from '@rotp/asset-extraction';
import { findReleaseRom } from './find-release-rom';

const findUsRom = (files: FileStore): Promise<Uint8Array | null> => findReleaseRom(files, GAME_ROM_LANGUAGE);

export { findUsRom };
