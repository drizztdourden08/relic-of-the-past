/* @layer renderer-components @kind logic */
import type { Message } from '@drizztdourden08/brock-core/i18n';
import { getItem } from '@rotp/game-data';
import type { SpriteTargetRecord } from '@rotp/game-data';
import { itemName, spriteName } from '@app/game/record-text';
import { ITEM_TARGET_NAMES } from './target-name.constants';

const targetName = (target: SpriteTargetRecord, text: (message: Message) => string): string => {
  const own = ITEM_TARGET_NAMES[target.id];
  if (own) return text(own);
  return target.item ? itemName(getItem(target.item.id)) : spriteName(target);
};

export { targetName };
