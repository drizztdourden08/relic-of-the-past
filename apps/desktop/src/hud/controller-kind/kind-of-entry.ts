/* @layer renderer-lib @kind logic */
import type { DeviceEntry } from '@drizztdourden08/brock-input';
import type { HudControllerKind } from '@rotp/hud';
import { displayPadOf } from '@app/input-display/display-pad-of';
import { KIND_OF_PRODUCT, KIND_OF_TYPE, NINTENDO_VENDOR } from './controller-kind.constants';

const kindOfEntry = (entry: DeviceEntry): HudControllerKind | undefined => {
  const { vendorId, productId, sdlType } = entry;
  const known = vendorId === NINTENDO_VENDOR ? KIND_OF_PRODUCT[productId] : undefined;
  if (known) return known;
  return displayPadOf(entry).look === 'snes' ? 'snes' : KIND_OF_TYPE[sdlType ?? ''];
};

export { kindOfEntry };
