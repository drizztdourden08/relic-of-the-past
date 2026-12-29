/* @layer renderer-lib @kind logic */
import { getModule, readWorldMap } from '@rotp/game-core';
import type { WorldMapPicture, WorldMapSide } from '@rotp/game-core';
import { log } from '@app/log-bus';
import { ASSET_FILE } from './world-pictures.constants';

const worldPictures = (): Readonly<Record<WorldMapSide, WorldMapPicture>> | null => {
  try {
    const file = getModule()?.FS.readFile(ASSET_FILE);
    const [light, dark] = file ? [readWorldMap(file, 'light'), readWorldMap(file, 'dark')] : [null, null];
    return light && dark ? { light, dark } : null;
  } catch (error) {
    log.app(`The world map could not be read: ${String(error)}`, 'warn');
    return null;
  }
};

export { worldPictures };
