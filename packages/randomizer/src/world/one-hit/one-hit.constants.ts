/* @layer shared-game @kind constants */
import type { OneHitWhere } from './one-hit.type';

const ONE_HIT_PLACES: readonly OneHitWhere[] = ['everywhere', 'dungeons', 'bosses'];

const MINUTE_STEP = 5;

export { MINUTE_STEP, ONE_HIT_PLACES };
