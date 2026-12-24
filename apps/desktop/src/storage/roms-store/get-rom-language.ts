/* @layer renderer-lib @kind logic */
import { assets } from '@rotp/roms';
import { log } from '@app/log-bus';
import { romRelease } from '../asset-files';
import { platformFiles } from '../platform-files';

const getRomLanguage = async (romFile: string): Promise<string | null> => {
  try {
    const bytes = await assets.readRomBytes(platformFiles(), romFile);
    return bytes === null ? null : (await romRelease(bytes))?.language ?? null;
  } catch (error) {
    log.app(`Could not read the language of ${romFile}: ${error instanceof Error ? error.message : String(error)}`, 'warn');
    return null;
  }
};

export { getRomLanguage };
