/* @layer renderer-lib @kind logic */
import type { PathNews } from '@app/stores/path-guide-store';
import { LEAST_CELLS } from './path-guide.constants';
import type { PathLeg } from './path-guide.type';

const closedNews = ({ workAt, lock, shut }: PathLeg): PathNews => {
  if (lock) return lock.isBig ? 'big-key' : 'small-key';
  return workAt === null ? 'work-ahead' : shut ?? 'work';
};

const fliesFirst = ({ landing, workAt, lock }: PathLeg): boolean => landing !== null && workAt === null && lock === null;

const hidesFirst = ({ hiddenAt, workAt, hasWork, isGoalHidden }: PathLeg, stopsAtHidden: boolean): boolean => {
  if (isGoalHidden && !hasWork) return true;
  return stopsAtHidden && hiddenAt !== null && hiddenAt <= (workAt ?? hiddenAt);
};

const nearNews = ({ end, step }: PathLeg): PathNews => {
  if (end === 'check') return 'here';
  return step === null ? 'shown' : 'step';
};

const openNews = (leg: PathLeg): PathNews => {
  if (leg.trick !== null) return 'trick';
  return leg.cells.length < LEAST_CELLS ? nearNews(leg) : 'shown';
};

const newsOf = (leg: PathLeg, stopsAtHidden: boolean): PathNews => {
  if (hidesFirst(leg, stopsAtHidden)) return 'hidden';
  if (fliesFirst(leg)) return 'fly';
  return leg.hasWork ? closedNews(leg) : openNews(leg);
};

export { newsOf };
