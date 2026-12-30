/* @layer renderer-lib @kind logic */
import type { PathNews } from '@app/stores/path-guide-store';
import { LEAST_CELLS } from './path-guide.constants';
import type { PathLeg } from './path-guide.type';

const closedNews = ({ workAt, lock }: PathLeg): PathNews => {
  if (lock) return lock.isBig ? 'big-key' : 'small-key';
  return workAt === null ? 'work-ahead' : 'work';
};

const fliesFirst = ({ landing, workAt, lock }: PathLeg): boolean => landing !== null && workAt === null && lock === null;

const newsOf = (leg: PathLeg, stopsAtHidden: boolean): PathNews => {
  const { hiddenAt, workAt, hasWork, trick, isGoalHidden } = leg;
  if (isGoalHidden && !hasWork) return 'hidden';
  if (stopsAtHidden && hiddenAt !== null && hiddenAt <= (workAt ?? hiddenAt)) return 'hidden';
  if (fliesFirst(leg)) return 'fly';
  if (hasWork) return closedNews(leg);
  if (trick !== null) return 'trick';
  return leg.cells.length < LEAST_CELLS && leg.end !== 'door' ? 'here' : 'shown';
};

export { newsOf };
