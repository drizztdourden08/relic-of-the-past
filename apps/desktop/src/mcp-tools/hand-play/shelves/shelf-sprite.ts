/* @layer renderer-app @kind logic */
import { readLiveSprites } from '@rotp/game-core';
import type { DevCore, LiveSprite } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import { SEAM_SPRITES } from './shelves.constants';

const shelfSprite = (core: DevCore, { shop, gameId }: CheckRecord): LiveSprite | undefined => {
  if (!shop) return undefined;
  const type = SEAM_SPRITES[shop.seam];
  return readLiveSprites(core).find((sprite) =>
    sprite.type === type && (shop.seam === 'bomb' || sprite.subtype === gameId.shopSeam?.subtype));
};

export { shelfSprite };
