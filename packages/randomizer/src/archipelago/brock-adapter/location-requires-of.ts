/* @layer shared-game @kind logic */
import { KAKARIKO_PAINTING } from '../../world/kakariko-painting.constants';
import { PALACE_LOCATIONS } from '../../world/four-sword-palace';
import { riddleOfLocation } from '../../world/gba';
import { MINIGAME_PLACE_BY_LOCATION } from '../../world/minigames/places';
import { isShopSlotLocation } from '../../world/shops/shop-slots';
import { isRotpLocation } from './is-rotp-location';
import type { LocationRequires } from '@drizztdourden08/brock-randomizer/archipelago';
import type { WorldLocation as BaseWorldLocation } from '@drizztdourden08/brock-randomizer/world';
import type { RotpKeys } from '../../world/rotp-keys.type';

const locationRequiresOf = (location: BaseWorldLocation<RotpKeys>): LocationRequires => {
  if (!isRotpLocation(location)) throw new Error(`not a RotP location: ${location.key}`);
  if (location.key === KAKARIKO_PAINTING) return { present: 'kakariko_painting' };
  if (isShopSlotLocation(location.key)) return { present: 'shop' };
  if (PALACE_LOCATIONS.has(location.key)) return { present: 'palace' };
  if (MINIGAME_PLACE_BY_LOCATION.has(location.key)) return { present: 'minigame' };
  if (riddleOfLocation(location.key) !== undefined) return { present: 'riddle' };
  return location.pondSlot ? { present: 'pond' } : { always: true };
};

export { locationRequiresOf };
