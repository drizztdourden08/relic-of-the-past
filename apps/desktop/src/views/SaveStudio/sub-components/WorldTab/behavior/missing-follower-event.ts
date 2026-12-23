/* @layer renderer-components @kind logic */
import { fieldById, readField } from '@rotp/game-core';
import { FOLLOWER_ID } from '../WorldTab.constants';
import type { FollowerEvent } from '../WorldTab.type';
import { followerEvent } from './follower-event';

/** The event the draft's follower comes from, when the ledger does not record it yet. */
const missingFollowerEvent = (block: Uint8Array): FollowerEvent | null => {
  const follower = fieldById(FOLLOWER_ID);
  const event = follower === null ? null : followerEvent(readField(block, follower));
  const ledger = event === null ? null : fieldById(event.ledgerFieldId);
  if (event === null || ledger === null) return null;
  return (readField(block, ledger) & event.mask) === 0 ? event : null;
};

export { missingFollowerEvent };
