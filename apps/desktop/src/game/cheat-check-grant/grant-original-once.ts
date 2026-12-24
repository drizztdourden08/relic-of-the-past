/* @layer bridge-wasm @kind logic */
import type { CheckRecord } from '@rotp/game-data';
import { grantOriginal } from '@rotp/randomizer';
import { getCompletedChecks, pollInventoryState } from '../tracker';

const grantOriginalOnce = (check: CheckRecord, receiveItemId: number): void => {
  pollInventoryState();
  if (getCompletedChecks().has(check.id)) return;
  grantOriginal(check, receiveItemId);
};

export { grantOriginalOnce };
