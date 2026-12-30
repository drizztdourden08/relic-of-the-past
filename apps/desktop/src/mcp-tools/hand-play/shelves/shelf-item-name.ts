/* @layer renderer-app @kind logic */
import { getCheck, getItem } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import { itemKeyName, trapLookAt } from '@rotp/randomizer';
import type { ItemKey, Placement } from '@rotp/randomizer';
import { SKULL } from './shelves.constants';

const shelfItemName = (item: ItemKey, shelf: CheckId, { traps }: Placement): string => {
  const room = getCheck(shelf).gameId.shopSeam?.roomId;
  const look = traps === undefined || room === undefined ? undefined : trapLookAt(traps, item, room);
  if (look === undefined) return itemKeyName(item);
  return look === null ? SKULL : getItem(look).name;
};

export { shelfItemName };
