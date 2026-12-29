/* @layer shared-game @kind logic */
import { FOUR_SWORD_RECEIVE_ID_BY_NAME } from './four-sword-receive-id.constants';

const fourSwordReceiveIdOfName = (standardItemName: string): number | undefined =>
  FOUR_SWORD_RECEIVE_ID_BY_NAME.get(standardItemName);

export { fourSwordReceiveIdOfName };
