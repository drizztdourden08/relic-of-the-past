/* @layer bridge-wasm @kind logic */
import { getCheck } from '@rotp/game-data';
import type { ScreenId } from '@rotp/game-data';
import { RIDDLE_SCREEN, riddleOfLocation } from '../../world/gba';
import { MINIGAME_PLACE_BY_LOCATION } from '../../world/minigames/places';
import { POND_INSTANCES } from '../../world/pond/pond-instances';
import { POND_RUNGS_BY_ID } from '../../world/pond/pond-rungs';
import { shopSlotLocationOf } from '../../world/shops/shop-slots';
import type { LocationKey } from '../../world/location-key';

const isScreen = (record: string): record is ScreenId => record.startsWith('screen-');

const checkBehind = (location: LocationKey): string | undefined =>
  shopSlotLocationOf(location)?.slot.checkId
  ?? MINIGAME_PLACE_BY_LOCATION.get(location)?.game.record
  ?? POND_INSTANCES.find(({ id }) => POND_RUNGS_BY_ID[id].includes(location))?.slots[0].key;

const virtualScreenOf = (location: LocationKey): ScreenId | undefined => {
  if (riddleOfLocation(location) !== undefined) return RIDDLE_SCREEN;
  const record = checkBehind(location);
  if (record === undefined) return undefined;
  return isScreen(record) ? record : getCheck(record).screenId;
};

export { virtualScreenOf };
