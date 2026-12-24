/* @layer bridge-wasm @kind logic */
import type { CheckId, DungeonId } from '@rotp/game-data';
import { ENDING_CHECK_ID } from './presets.constants';
import { storyEvents } from './story-events';

const storyAnchor = (checkId: CheckId): DungeonId | undefined => {
  const story = storyEvents();
  const at = story.findIndex(({ id }) => id === checkId);
  const ending = story.findIndex(({ id }) => id === ENDING_CHECK_ID);
  const before = at < 0 || at > ending ? [] : story.slice(0, at).reverse();
  return before.find(({ dungeonId }) => dungeonId !== undefined)?.dungeonId;
};

export { storyAnchor };
