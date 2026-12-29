/* @layer renderer-lib @kind logic */
import { getModule, readWorldSigns } from '@rotp/game-core';
import type { WorldSigns } from '@rotp/game-core';
import { log } from '@app/log-bus';
import { ASSET_FILE } from './world-pictures.constants';

const worldSigns = (): WorldSigns | null => {
  try {
    const file = getModule()?.FS.readFile(ASSET_FILE);
    return file ? readWorldSigns(file) : null;
  } catch (error) {
    log.app(`The signs of the world map could not be read: ${String(error)}`, 'warn');
    return null;
  }
};

export { worldSigns };
