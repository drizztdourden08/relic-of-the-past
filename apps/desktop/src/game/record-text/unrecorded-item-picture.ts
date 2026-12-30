/* @layer renderer-app @kind logic */
import { capacityFamilyOfItemName } from '@rotp/game-data';
import { itemKeyName, UNRECORDED } from '@rotp/randomizer';
import type { ItemKey } from '@rotp/randomizer';
import { QUIVER_PICTURE, UPGRADE_PICTURE } from './unrecorded-item-picture.constants';

const unrecordedItemPicture = (item: ItemKey): string | undefined => {
  if (item === UNRECORDED.quiver) return QUIVER_PICTURE;
  const family = capacityFamilyOfItemName(itemKeyName(item));
  return family === undefined ? undefined : `${UPGRADE_PICTURE}${family}`;
};

export { unrecordedItemPicture };
