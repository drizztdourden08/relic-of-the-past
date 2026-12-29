/* @layer shared-game @kind logic */
import { FOUR_SWORD_RECEIVE_ID_BY_ITEM } from './four-sword-receive-id.constants';

const fourSwordReceiveIdOfItem = (itemId: string): number | undefined =>
  FOUR_SWORD_RECEIVE_ID_BY_ITEM.get(itemId);

export { fourSwordReceiveIdOfItem };
