/* @layer bridge-wasm @kind logic */
import { gameScreenIdOf, getCheck, getScreen } from '@rotp/game-data';
import type { LocationKey } from '../../world/location-key';
import { checkIdOfLocation } from '../../world/location-record';
import { ALL_SHOP_SLOT_LOCATIONS } from '../../world/shops/shop-slots';
import { OUTDOORS } from './seen-item.constants';

const trapPlaceOf = (location: LocationKey): number => {
  const shelf = ALL_SHOP_SLOT_LOCATIONS.get(location);
  if (shelf !== undefined) return shelf.slot.roomId;
  const checkId = checkIdOfLocation(location);
  if (checkId === undefined) return 0;
  const { gameId, screenId } = getCheck(checkId);
  if (gameId.owScreen !== undefined) return OUTDOORS | gameId.owScreen;
  const screen = screenId === undefined ? null : gameScreenIdOf(getScreen(screenId));
  if (screen === null) return 0;
  return screen.kind === 'overworld' ? OUTDOORS | screen.screen : screen.room;
};

export { trapPlaceOf };
