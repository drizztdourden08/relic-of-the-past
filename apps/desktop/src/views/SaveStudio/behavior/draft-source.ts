/* @layer renderer-components @kind logic */
import { readSlotBlock } from '@rotp/game-core';
import type { SlotRef } from '../SaveStudio.type';
import { slotChanges } from './slot-changes';
import type { DraftSource } from './studio-tab.type';

const draftKey = ({ profileId, slot }: SlotRef): string => `${profileId}:${slot}`;

/** The block a draft starts from: the selected slot's file, or nothing when the slot holds none. */
const draftSource = (images: ReadonlyMap<string, Uint8Array | null> | null, target: SlotRef | null): DraftSource | null => {
  const image = target === null ? null : images?.get(target.profileId) ?? null;
  if (target === null || image === null || !slotChanges.holdsFile(image, target.slot)) return null;
  const block = readSlotBlock(image, target.slot);
  return block === null ? null : { key: draftKey(target), block };
};

export { draftSource };
