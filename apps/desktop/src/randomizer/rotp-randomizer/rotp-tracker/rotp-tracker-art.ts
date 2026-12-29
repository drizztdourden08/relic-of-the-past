/* @layer renderer-app @kind logic */
import { getItem, getItemSprite, getSpritesBase, resolveItemSprite } from '@rotp/game-data';
import type { ItemId } from '@rotp/game-data';
import { textOf } from '@app/shell/text-bridge';
import { EVENT_MARK } from '@app/compounds/ChecksTracker/ChecksTracker.constants';
import { useSpriteAvailabilityStore } from '@app/stores/sprite-availability-store';
import { getCurrentInventory } from '@app/game/tracker';
import { BOTTLE_ITEM, BOTTLE_MARKS } from '@app/game/tracker/bridge/bottle-marks.constants';
import { missingArtOf } from './missing-art-of';
import { trackerCheckOf } from './rotp-tracker-check-of';
import { TRACKER_EVENT_KIND } from './rotp-tracker.constants';
import { NOTHING_HELD, SLOTS } from './rotp-tracker-art.constants';

const spriteUrlOf = (file: string): string => `${getSpritesBase()}${file}.png`;

const tierArt = (key: string): string | null => {
  const slot = SLOTS.find((candidate) => candidate.trackerItemIds.includes(key as ItemId));
  return slot === undefined ? null : spriteUrlOf(resolveItemSprite(slot, new Set([key as ItemId])).sprite);
};

const slotArt = (key: string): string | null => {
  const slot = SLOTS.find((candidate) => textOf(candidate.displayName).toLowerCase() === key.toLowerCase());
  return slot === undefined ? null : spriteUrlOf(resolveItemSprite(slot, NOTHING_HELD).sprite);
};

const itemArt = (key: string): string | null => {
  try {
    getItem(key);
  } catch {
    return null;
  }
  return getItemSprite(key as ItemId) ?? null;
};

const rotpArtOf = (key: string): string | null => {
  if (BOTTLE_MARKS.includes(key)) return rotpArtOf(BOTTLE_ITEM);
  if (trackerCheckOf(key)?.kind === TRACKER_EVENT_KIND) return EVENT_MARK;
  if (!useSpriteAvailabilityStore.getState().available) return null;
  const picture = tierArt(key) ?? slotArt(key) ?? itemArt(key);
  return picture === null || getCurrentInventory().has(key as ItemId) ? picture : missingArtOf(picture);
};

export { rotpArtOf };
