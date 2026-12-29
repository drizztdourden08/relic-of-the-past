/* @layer shared-game @kind logic */
import { DUNGEON_ITEM_PALACE_COUNT } from '../dungeon-item-receive-id';
import { KEY_RING_VIRT_FIRST, SKELETON_VIRT_ID } from './key-bundles.constants';

const isKeyBundleReceiveId = (id: number): boolean =>
  (id >= KEY_RING_VIRT_FIRST && id < KEY_RING_VIRT_FIRST + DUNGEON_ITEM_PALACE_COUNT) || Object.values(SKELETON_VIRT_ID).includes(id);

export { isKeyBundleReceiveId };
