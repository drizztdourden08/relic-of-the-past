/* @layer bridge-wasm @kind logic */
import { getCheck } from '@rotp/game-data';
import type { DungeonId } from '@rotp/game-data';
import { ITEM } from '../../world/item-ids';
import { PRIZE_LOCATIONS } from '../../world/scope-tables';
import type { Placement } from '../../world/fill/placement.type';

const pendantDungeonOf = ({ locations }: Placement): DungeonId | undefined => {
  const prize = [...PRIZE_LOCATIONS].find((location) => locations[location] === ITEM.greenPendant);
  return prize === undefined ? undefined : getCheck(prize).dungeonId;
};

export { pendantDungeonOf };
