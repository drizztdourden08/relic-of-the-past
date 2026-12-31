/* @layer shared-game @kind logic */
import { getCheck, standardNameOfCheck } from '@rotp/game-data';
import { itemAt } from '../../../checked-access';
import { RIDDLE_NAME, riddleOfLocation } from '../../gba';
import { MINIGAME_PLACE_BY_LOCATION } from '../../minigames/places';
import { isSlotKey } from '../../location-key';
import { shopSlotLocationOf } from '../../shops/shop-slots';
import { POND_LABEL_BY_ID, POND_RUNG, RESTOCK_ORDINALS } from './location-display-name.constants';
import type { LocationKey } from '../../location-key';

const slotName = (key: LocationKey): string => {
  const riddle = riddleOfLocation(key);
  if (riddle !== undefined) return `${RIDDLE_NAME} ${riddle}`;
  const place = MINIGAME_PLACE_BY_LOCATION.get(key);
  if (place !== undefined) return `${place.game.label} ${place.number}`;
  const rung = POND_RUNG.exec(key);
  if (rung !== null) {
    const label = POND_LABEL_BY_ID.get(itemAt(rung, 1));
    if (label !== undefined) return `${label} ${rung[2]}`;
  }
  return key;
};

const shopName = (key: LocationKey): string | undefined => {
  const purchase = shopSlotLocationOf(key);
  if (purchase === undefined) return undefined;
  const shelf = standardNameOfCheck(getCheck(purchase.slot.checkId));
  const ordinal = RESTOCK_ORDINALS[purchase.depthIndex - 1];
  return ordinal === undefined ? shelf : `${shelf} (${ordinal})`;
};

const locationDisplayName = (key: LocationKey): string =>
  shopName(key) ?? (isSlotKey(key) ? slotName(key) : standardNameOfCheck(getCheck(key)));

export { locationDisplayName };
