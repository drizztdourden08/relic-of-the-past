/* @layer renderer-components @kind logic */
import { resolveDeviceFromEntry } from '@drizztdourden08/brock-input/renderer';
import type { CoreBindings } from '@rotp/game-data';
import { TOUCH_DEVICE_ENTRY, defaultModernBindings, keyboardModernBindings } from '@rotp/input-mapping';
import { OWN_CONTROLLER } from './sample-pads.constants';
import type { PreviewController } from './sample-pads.type';

const padCore = (controller: PreviewController, own: CoreBindings | null): CoreBindings | null => {
  if (controller === OWN_CONTROLLER) return own;
  if (controller === 'keyboard') return keyboardModernBindings().core;
  return defaultModernBindings(resolveDeviceFromEntry(TOUCH_DEVICE_ENTRY).controls).core;
};

export { padCore };
