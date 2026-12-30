/* @layer shared-game @kind logic */
import type { ItemId } from '@rotp/game-data';
import { itemAt } from '../../checked-access';
import { GOOD_LOOKS, LOOK_COUNT, TRAP_LOOK } from './trap-choices.constants';
import type { Rng } from '../../rng';

const looksOf = (rng: Rng, look: string): readonly (ItemId | null)[] => {
  if (look === TRAP_LOOK.itself) return Array<null>(LOOK_COUNT).fill(null);
  const left = [...GOOD_LOOKS];
  const good = Array.from({ length: LOOK_COUNT }, () => itemAt(left.splice(rng.int(left.length), 1), 0));
  return look === TRAP_LOOK.mixed ? good.map((item, at) => (at % 2 === 0 ? item : null)) : good;
};

export { looksOf };
