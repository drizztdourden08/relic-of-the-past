/* @layer renderer-app @kind logic */
import { readLiveSprites } from '@rotp/game-core';
import type { DevCore, Point } from '@rotp/game-core';
import type { CheckRecord } from '@rotp/game-data';
import { SEAM_SPRITES } from './shelves.constants';

const shelfPosition = (core: DevCore, { shop, gameId }: CheckRecord): Point | null => {
  if (!shop) return null;
  const type = SEAM_SPRITES[shop.seam];
  return readLiveSprites(core).find((sprite) =>
    sprite.type === type && (shop.seam === 'bomb' || sprite.subtype === gameId.shopSeam?.subtype))?.world ?? null;
};

export { shelfPosition };
