/* @layer shared-game @kind logic */
import { ITEM } from '../item-ids';
import type { ItemKey } from '../item-ids';
import type { WorldOptions } from '../world.type';

const isSharedKey = (key: ItemKey | null, { universalKeys, openStart }: WorldOptions): boolean =>
  universalKeys !== undefined && key !== null && (openStart === true || key !== ITEM.smallKeyHyruleCastle);

export { isSharedKey };
