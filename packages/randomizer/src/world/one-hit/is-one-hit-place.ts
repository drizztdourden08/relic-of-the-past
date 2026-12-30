/* @layer shared-game @kind logic */
import { ONE_HIT_PLACES } from './one-hit.constants';
import type { OneHitWhere } from './one-hit.type';

const isOneHitPlace = (where: string): where is OneHitWhere => ONE_HIT_PLACES.some((place) => place === where);

export { isOneHitPlace };
