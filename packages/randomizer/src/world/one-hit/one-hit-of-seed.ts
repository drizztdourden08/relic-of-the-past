/* @layer shared-game @kind logic */
import { createRng } from '../../rng';
import { drawRange, settingOfValues } from '../setting-pattern';
import { isOneHitPlace } from './is-one-hit-place';
import { ONE_HIT_BLOCK } from './one-hit-block.constants';
import { MINUTE_STEP } from './one-hit.constants';
import type { PartialOptionValues } from '../options.type';
import type { OneHit } from './one-hit.type';

const oneHitOfSeed = (seed: string, values: PartialOptionValues): OneHit | undefined => {
  const { where, minutes, fairy, fall } = settingOfValues(ONE_HIT_BLOCK, values).common;
  if (!isOneHitPlace(where)) return undefined;
  return { where, minutes: drawRange(createRng(`${seed}:one-hit`), minutes, MINUTE_STEP), fairySaves: fairy, fallCounts: fall };
};

export { oneHitOfSeed };
