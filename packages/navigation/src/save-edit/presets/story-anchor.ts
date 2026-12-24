/* @layer bridge-wasm @kind logic */
import type { CheckId, DungeonId } from '@rotp/game-data';
import { storyEvents } from './story-events';

const storyAnchor = (checkId: CheckId): DungeonId | undefined => {
  const story = storyEvents();
  const at = story.findIndex(({ id }) => id === checkId);
  const before = at < 0 ? [] : story.slice(0, at).reverse();
  return before.find(({ dungeonId }) => dungeonId !== undefined)?.dungeonId;
};

export { storyAnchor };
