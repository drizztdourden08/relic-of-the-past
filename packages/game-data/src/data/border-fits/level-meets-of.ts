/* @layer shared-game-data @kind logic */
import { BORDER_FIT_FILES, MEETS_BY_HEIGHT } from './border-fits.constants';
import type { BorderFit } from './border-fits.type';

const levelMeetsOf = (area: number): readonly BorderFit[] => (Object.values(BORDER_FIT_FILES)[0]?.borders ?? [])
  .filter(({ from, to }) => from === area || to === area)
  .map((fit) => ({ ...fit, meets: MEETS_BY_HEIGHT[`${String(fit.from)}-${String(fit.to)}`] ?? fit.meets }));

export { levelMeetsOf };
