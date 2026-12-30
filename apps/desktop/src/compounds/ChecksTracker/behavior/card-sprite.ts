/* @layer renderer-components @kind logic */
import { getItemSprite, spriteUrlOf } from '@rotp/game-data';
import type { ItemId } from '@rotp/game-data';
import { EVENT_MARK } from '../ChecksTracker.constants';

const cardSpriteOf = (isEvent: boolean, shownId: ItemId | undefined, picture?: string): string | undefined => {
  if (isEvent) return EVENT_MARK;
  if (shownId) return getItemSprite(shownId);
  return picture === undefined ? undefined : spriteUrlOf(picture);
};

export { cardSpriteOf };
