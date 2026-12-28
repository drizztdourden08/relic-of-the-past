/* @layer renderer-app @kind logic */
import { all } from '@rotp/game-data';
import type { CheckRecord } from '@rotp/game-data';

let byBit: Map<number, CheckRecord> | null = null;

const eventChecks = (): Map<number, CheckRecord> => {
  if (byBit !== null) return byBit;
  const found = new Map<number, CheckRecord>();
  all('check').forEach((check) => {
    const bit = check.gameId.eventBit;
    if (bit !== undefined) found.set(bit, check);
  });
  byBit = found;
  return found;
};

export { eventChecks };
