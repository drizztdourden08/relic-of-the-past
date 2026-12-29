/* @layer shared-game @kind logic */
import { itemAt } from '../../../checked-access';
import type { Rng } from '../../../rng';

const drawTicked = <T extends string>(rng: Rng, ticked: readonly T[]): T | undefined =>
  (ticked.length === 0 ? undefined : itemAt(ticked, rng.int(ticked.length)));

export { drawTicked };
