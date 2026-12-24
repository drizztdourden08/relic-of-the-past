/* @layer bridge-wasm @kind logic */
import type { CheckId, ItemId } from '@rotp/game-data';
import { STORY_EVENT } from '../../world/events/story-events.constants';
import { ITEM } from '../../world/item-ids';

const actsInEffect = (
  completedChecks: ReadonlySet<CheckId>, heldItemIds: ReadonlySet<ItemId> | undefined,
): ReadonlySet<CheckId> => {
  if (heldItemIds === undefined || heldItemIds.has(ITEM.activatedFlute)) return completedChecks;
  return new Set([...completedChecks].filter((checkId) => checkId !== STORY_EVENT.weathervaneOpened));
};

export { actsInEffect };
