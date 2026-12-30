/* @layer renderer-lib @kind logic */
import type { PathNews } from '@app/stores/path-guide-store';
import type { PathLeg } from './path-guide.type';

const closedNews = ({ workAt, lock }: PathLeg): PathNews => {
  if (lock) return lock.isBig ? 'big-key' : 'small-key';
  return workAt === null ? 'work-ahead' : 'work';
};

const newsOf = (leg: PathLeg, stopsAtHidden: boolean): PathNews => {
  const { hiddenAt, workAt, hasWork, trick } = leg;
  if (stopsAtHidden && hiddenAt !== null && hiddenAt <= (workAt ?? hiddenAt)) return 'hidden';
  if (hasWork) return closedNews(leg);
  return trick === null ? 'shown' : 'trick';
};

export { newsOf };
