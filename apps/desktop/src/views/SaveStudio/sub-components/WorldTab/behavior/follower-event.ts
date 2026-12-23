/* @layer renderer-components @kind logic */
import { all } from '@rotp/game-data';
import type { CheckRecord } from '@rotp/game-data';
import { checkName } from '@app/game/record-text';
import { BYTE_BITS, LEDGER_PREFIX } from '../WorldTab.constants';
import type { FollowerEvent } from '../WorldTab.type';

const givesFollower = ({ now, gameId }: CheckRecord, follower: number): boolean => (
  now !== undefined && 'followerEq' in now && now.followerEq === follower && gameId?.eventBit !== undefined
);

/** The event that gives this follower, with the ledger bit that records it. Null when no event record gives it. */
const followerEvent = (follower: number): FollowerEvent | null => {
  const record = all('check').find((entry) => givesFollower(entry, follower));
  const eventBit = record?.gameId?.eventBit;
  if (record === undefined || eventBit === undefined) return null;
  return { name: checkName(record), ledgerFieldId: `${LEDGER_PREFIX}${Math.floor(eventBit / BYTE_BITS)}`, mask: 2 ** (eventBit % BYTE_BITS) };
};

export { followerEvent };
