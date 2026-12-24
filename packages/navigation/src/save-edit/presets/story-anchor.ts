/* @layer bridge-wasm @kind logic */
import { all } from '@rotp/game-data';
import type { CheckId, CheckRecord, DungeonId } from '@rotp/game-data';

const isStoryEvent = ({ kind, eventGroup }: CheckRecord): boolean => kind === 'event' && (eventGroup ?? 'story') === 'story';

const storyAnchor = (checkId: CheckId): DungeonId | undefined => {
  const story = all('check').filter(isStoryEvent);
  const at = story.findIndex(({ id }) => id === checkId);
  const before = at < 0 ? [] : story.slice(0, at).reverse();
  return before.find(({ dungeonId }) => dungeonId !== undefined)?.dungeonId;
};

export { storyAnchor };
