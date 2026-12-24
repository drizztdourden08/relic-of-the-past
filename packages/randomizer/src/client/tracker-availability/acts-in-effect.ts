/* @layer bridge-wasm @kind logic */
import type { CheckId, ItemId } from '@rotp/game-data';
import { STORY_EVENT } from '../../world/events/story-events.constants';
import { ITEM } from '../../world/item-ids';

const holdsFlute = (heldItemIds: ReadonlySet<ItemId>): boolean =>
  heldItemIds.has(ITEM.flute) || heldItemIds.has(ITEM.activatedFlute);

const actsInEffect = (
  completedChecks: ReadonlySet<CheckId>, heldItemIds: ReadonlySet<ItemId> | undefined,
): ReadonlySet<CheckId> => {
  if (heldItemIds === undefined || holdsFlute(heldItemIds)) return completedChecks;
  return new Set([...completedChecks].filter((checkId) => checkId !== STORY_EVENT.weathervaneOpened));
};

export { actsInEffect };
