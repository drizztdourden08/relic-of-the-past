/* @layer renderer-app @kind logic */
import { devMemory, readLiveSprites } from '@rotp/game-core';
import type { DevCore } from '@rotp/game-core';
import { LINK_RAM } from './link-bytes.constants';
import { WALLMASTER } from './scene-text.constants';

const isWallmasterHold = (core: DevCore): boolean =>
  devMemory.read(core, 'ram', LINK_RAM.immobile) !== 0 && readLiveSprites(core).some(({ type }) => type === WALLMASTER);

export { isWallmasterHold };
