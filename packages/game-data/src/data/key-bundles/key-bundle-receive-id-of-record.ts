/* @layer shared-game @kind logic */
import { getDungeon } from '../facade';
import type { ItemRecord } from '../types';
import { KEY_RING_OF_DUNGEON, KEY_RING_VIRT_FIRST, SHARED_KEY_VIRT_ID } from './key-bundles.constants';

const keyBundleReceiveIdOfRecord = ({ id, dungeonId }: ItemRecord): number | undefined => {
  if (dungeonId === undefined || KEY_RING_OF_DUNGEON[dungeonId] !== id) return SHARED_KEY_VIRT_ID[id];
  const palaceIndex = getDungeon(dungeonId).gameId.palaceIndex;
  return palaceIndex === undefined ? undefined : KEY_RING_VIRT_FIRST | (palaceIndex >> 1);
};

export { keyBundleReceiveIdOfRecord };
