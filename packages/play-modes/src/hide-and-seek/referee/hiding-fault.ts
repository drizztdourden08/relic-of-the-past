/* @layer package @kind logic */
import { isShutRoom } from '../found/is-shut-room';
import { mayHideIn } from '../found/may-hide-in';
import type { HidingCheck, HidingFault } from './hiding-fault.type';

const hidingFault = ({ rules, spot, isStanding, hasWay }: HidingCheck): HidingFault | null => {
  if (isShutRoom(spot.place)) return 'never';
  if (!rules.places.kinds.includes(spot.kind)) return 'kind';
  if (!mayHideIn(rules, spot)) return 'region';
  if (!isStanding) return 'not-standing';
  return hasWay ? null : 'no-way';
};

export { hidingFault };
