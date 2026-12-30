/* @layer renderer-lib @kind logic */
import type { PathNews } from '@app/stores/path-guide-store';
import { LEAST_CELLS } from './path-guide.constants';
import type { PathLeg } from './path-guide.type';

const closedNews = ({ workAt, lock }: PathLeg): PathNews => {
  if (lock) return lock.isBig ? 'big-key' : 'small-key';
  return workAt === null ? 'work-ahead' : 'work';
};

const fliesFirst = ({ landing, workAt, lock }: PathLeg): boolean => landing !== null && workAt === null && lock === null;

const hidesFirst = ({ hiddenAt, workAt, hasWork, isGoalHidden }: PathLeg, stopsAtHidden: boolean): boolean => {
  if (isGoalHidden && !hasWork) return true;
  return stopsAtHidden && hiddenAt !== null && hiddenAt <= (workAt ?? hiddenAt);
};

const openNews = ({ trick, cells, end }: PathLeg): PathNews => {
  if (trick !== null) return 'trick';
  return cells.length < LEAST_CELLS && end !== 'door' ? 'here' : 'shown';
};

const newsOf = (leg: PathLeg, stopsAtHidden: boolean): PathNews => {
  if (hidesFirst(leg, stopsAtHidden)) return 'hidden';
  if (fliesFirst(leg)) return 'fly';
  return leg.hasWork ? closedNews(leg) : openNews(leg);
};

export { newsOf };
