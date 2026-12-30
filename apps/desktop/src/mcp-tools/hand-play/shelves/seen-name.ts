/* @layer renderer-app @kind logic */
import { isTrapItem } from '@rotp/game-data';
import { itemKeyName } from '@rotp/randomizer';
import type { ItemKey } from '@rotp/randomizer';
import { SKULL } from './shelves.constants';

const seenName = (item: ItemKey): string => (isTrapItem(item) ? SKULL : itemKeyName(item));

export { seenName };
