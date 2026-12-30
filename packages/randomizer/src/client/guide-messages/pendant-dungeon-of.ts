/* @layer bridge-wasm @kind logic */
import { getCheck } from '@rotp/game-data';
import type { DungeonId } from '@rotp/game-data';
import { checkIdOfLocation } from '../../world/location-record';
import { pendantPrizesOf } from './pendant-prizes-of';
import type { Placement } from '../../world/fill/placement.type';

const pendantDungeonOf = (placement: Placement): DungeonId | undefined => {
  const [prize] = pendantPrizesOf(placement);
  const check = prize === undefined ? undefined : checkIdOfLocation(prize);
  return check === undefined ? undefined : getCheck(check).dungeonId;
};

export { pendantDungeonOf };
