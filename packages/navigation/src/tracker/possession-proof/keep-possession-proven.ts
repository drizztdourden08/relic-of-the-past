/* @layer bridge-wasm @kind logic */
import { getCheck } from '@rotp/game-data';
import type { CheckId } from '@rotp/game-data';
import { isPossessionProven } from './is-possession-proven';

const keepPossessionProven = (before: ReadonlySet<CheckId>, now: ReadonlySet<CheckId>): Set<CheckId> => {
  const lost = [...before].filter((id) => !now.has(id) && isPossessionProven(getCheck(id)));
  return new Set([...now, ...lost]);
};

export { keepPossessionProven };
