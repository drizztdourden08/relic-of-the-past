/* @layer bridge-wasm @kind logic */
import { asNativeReceiveId, getItem } from '@rotp/game-data';
import type { ItemId } from '@rotp/game-data';
import { REFUSAL_OF_ITEM } from './cheat-check-grant.constants';
import type { OriginalGrantPlan } from './cheat-check-grant.type';

const originalItemOf = (itemId: ItemId): OriginalGrantPlan => {
  const { dungeonId, gameId, name } = getItem(itemId);
  const refusal = dungeonId === undefined ? REFUSAL_OF_ITEM[itemId] : 'dungeon-item';
  if (refusal !== undefined) return { refusal };
  const receiveItemId = asNativeReceiveId(gameId?.receiveItemId);
  return receiveItemId === undefined ? { refusal: 'no-item' } : { receiveItemId, itemLabel: name };
};

export { originalItemOf };
