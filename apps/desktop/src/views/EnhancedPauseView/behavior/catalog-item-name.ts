/* @layer renderer-hud @kind logic */
import { getItem } from '@rotp/game-data';
import { itemName } from '@app/game/record-text';
import { TIER_NAME_RECORDS, TRAILING_NOTE } from '../EnhancedPauseView.constants';

const catalogItemName = (recordId: string, tier: number, menuName: string): string => {
  const record = getItem(TIER_NAME_RECORDS[`${recordId}-${tier}`] ?? recordId);
  const local = itemName(record);
  return menuName && local === record.name ? menuName : local.replace(TRAILING_NOTE, '');
};

export { catalogItemName };
