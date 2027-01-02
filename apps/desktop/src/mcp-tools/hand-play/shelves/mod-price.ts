/* @layer renderer-app @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { goodPrice } from '@rotp/mods';
import { worldToGive } from '@app/mods/world/world-to-give';
import { SEAM_SPRITES } from './shelves.constants';

const modPrice = ({ shop, gameId }: CheckRecord): number | null => {
  const world = worldToGive.current, subtype = gameId.shopSeam?.subtype;
  if (world === null || world.isSeed || shop === undefined || subtype === undefined) return null;
  return goodPrice(world.mods.map(({ tables }) => tables), SEAM_SPRITES[shop.seam], subtype);
};

export { modPrice };
