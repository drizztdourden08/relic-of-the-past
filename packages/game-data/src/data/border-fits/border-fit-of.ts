/* @layer shared-game-data @kind logic */
import { BORDER_FIT_FILES } from './border-fits.constants';
import type { BorderFit } from './border-fits.type';

const borderFitOf = (one: number, other: number): BorderFit | null =>
  Object.values(BORDER_FIT_FILES)[0]?.borders.find(({ from, to }) => (from === one && to === other) || (from === other && to === one)) ?? null;

export { borderFitOf };
