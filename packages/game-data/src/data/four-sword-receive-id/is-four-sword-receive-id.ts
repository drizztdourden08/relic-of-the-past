/* @layer shared-game @kind logic */
import { FOUR_SWORD_VIRT_FIRST, FOUR_SWORD_VIRT_LAST } from './four-sword-receive-id.constants';

const isFourSwordReceiveId = (id: number): boolean =>
  Number.isInteger(id) && id >= FOUR_SWORD_VIRT_FIRST && id <= FOUR_SWORD_VIRT_LAST;

export { isFourSwordReceiveId };
