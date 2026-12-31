/* @layer shared-game @kind logic */
import { FillError } from '@drizztdourden08/brock-randomizer/world';
import { worldFromPlacement } from '../../../placement-availability/world-from-placement';
import { accessibilityFailures } from '../../accessibility/accessibility-check';
import { sweepPlacementSpheres } from '../verify-placement';
import type { Placement } from '../placement.type';

const checkAsPlayed = (placement: Placement): Placement => {
  const { accessibility: mode, capacity } = placement.stats;
  const world = worldFromPlacement(placement, true, undefined);
  const { beaten, uncollected, missedEvents } = sweepPlacementSpheres(world);
  if (!beaten) throw new FillError('play through', 'the seed cannot be won by the rules the tracker uses');
  const closed = accessibilityFailures({
    mode, capacity, uncollected, missedEvents, enemyNumbers: placement.enemyNumbers, placedItems: world.placedItems,
  });
  if (closed.length > 0) throw new FillError('play through', `${closed.length} never open: ${closed.slice(0, 5).join('; ')}`);
  return placement;
};

export { checkAsPlayed };
