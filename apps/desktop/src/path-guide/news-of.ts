/* @layer renderer-lib @kind logic */
import type { PathNews } from '@app/stores/path-guide-store';
import type { PathLeg } from './path-guide.type';

const newsOf = ({ hiddenAt, workAt, hasWork }: PathLeg, stopsAtHidden: boolean): PathNews => {
  if (stopsAtHidden && hiddenAt !== null && hiddenAt <= (workAt ?? hiddenAt)) return 'hidden';
  if (workAt !== null) return 'work';
  return hasWork ? 'work-ahead' : 'shown';
};

export { newsOf };
