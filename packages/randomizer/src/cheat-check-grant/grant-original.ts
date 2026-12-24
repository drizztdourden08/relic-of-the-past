/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { markCheckCollected } from '../cheat-check-mark';
import { enqueueCheatGrant } from '../cheats/grants/enqueue-cheat-grant';
import { getState } from '../delivery-queue';

const queuedGrants = new Map<string, string>();

const isGrantQueued = (checkId: string): boolean => {
  const entryId = queuedGrants.get(checkId);
  if (entryId === undefined) return false;
  const { pending, delivering } = getState();
  return delivering?.id === entryId || pending.some(({ id }) => id === entryId);
};

const grantOriginal = (check: CheckRecord, receiveItemId: number): void => {
  if (isGrantQueued(check.id)) return;
  const action = { type: 'give_item', itemId: receiveItemId } as const;
  const entryId = enqueueCheatGrant(receiveItemId, action, () => markCheckCollected(check));
  if (entryId !== null) queuedGrants.set(check.id, entryId);
};

export { grantOriginal };
