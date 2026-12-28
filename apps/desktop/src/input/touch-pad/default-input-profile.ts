/* @layer renderer-lib @kind logic */
import { buildConsoleDefaultMappings, KEYBOARD_DEFAULT, profileFromPreset, TOUCH_DEVICE_ENTRY } from '@rotp/input-mapping';
import type { InputProfile } from '@rotp/input-mapping';
import { TOUCH_DEVICE_PRODUCT_ID, TOUCH_DEVICE_VENDOR_ID } from './touch-device.constants';
import { touchPadAllowed } from './touch-pad-allowed';

const touchProfile = (name: string): InputProfile => {
  const device = { vendorId: TOUCH_DEVICE_VENDOR_ID, productId: TOUCH_DEVICE_PRODUCT_ID };
  const defaults = buildConsoleDefaultMappings({ sdlType: 'switch-pro', ...device });
  const now = Date.now();
  return {
    id: 'default-touch',
    name,
    deviceType: 'gamepad',
    deviceFamily: 'generic',
    mappings: defaults.map((mapping) => ({ ...mapping, sourceVid: device.vendorId, sourcePid: device.productId })),
    isDefault: true,
    assignedDevice: { ...device, displayName: name, deviceFamily: 'generic' },
    createdAt: now,
    modifiedAt: now,
  };
};

const defaultInputProfile = (touchName: string = TOUCH_DEVICE_ENTRY.product): InputProfile =>
  (touchPadAllowed() ? touchProfile(touchName) : profileFromPreset(KEYBOARD_DEFAULT));

export { defaultInputProfile };
