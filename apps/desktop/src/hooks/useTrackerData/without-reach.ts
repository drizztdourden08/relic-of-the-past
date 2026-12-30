/* @layer renderer-lib @kind logic */
import type { CheckId, CheckStatus } from '@rotp/game-data';

const withoutReach = (snapshot: ReadonlyMap<CheckId, CheckStatus>): Map<CheckId, CheckStatus> =>
  new Map([...snapshot].map(([id, status]) => [id, status === 'reachable' ? 'blocked' : status]));

export { withoutReach };
