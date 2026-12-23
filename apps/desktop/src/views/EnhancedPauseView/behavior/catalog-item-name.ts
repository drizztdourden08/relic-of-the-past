/* @layer renderer-hud @kind logic */
import { getItem } from '@rotp/game-data';
import { itemName } from '@app/game/record-text';
import { TRAILING_NOTE } from '../EnhancedPauseView.constants';

const catalogItemName = (recordId: string, menuName: string): string => {
  const record = getItem(recordId);
  const local = itemName(record);
  return local === record.name ? menuName : local.replace(TRAILING_NOTE, '');
};

export { catalogItemName };
