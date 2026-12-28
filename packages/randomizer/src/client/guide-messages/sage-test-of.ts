/* @layer bridge-wasm @kind logic */
import type { GuideTextKey } from '../../receipt-text/guide-lines';
import type { Placement } from '../../world/fill/placement.type';
import { EASTERN_PALACE } from './guide-places.constants';
import { pendantDungeonOf } from './pendant-dungeon-of';

const sageTestOf = (placement: Placement): GuideTextKey | undefined => {
  const dungeon = pendantDungeonOf(placement);
  if (dungeon === EASTERN_PALACE) return undefined;
  if (placement.stats.storyGates.sahasrahla === 'easternPalace') return 'sageTestPalace';
  return dungeon === undefined ? 'sageTestAnywhere' : 'sageTest';
};

export { sageTestOf };
