/* @layer renderer-lib @kind logic */
import { resolveDeviceFromEntry } from '@drizztdourden08/brock-input';
import type { DeviceEntry } from '@drizztdourden08/brock-input';
import type { InputProfile } from '../../controls/devices/devices.type';
import { TOUCH_PREFILL_ORDER } from '../../scheme';
import { TOUCH_PAD_KEY } from '../../touch/touch-emit.constants';
import { profileDevice } from './profile-device';
import type { ProfilePad } from './profile-pad.type';

const profilePad = (profile: InputProfile, devices: readonly DeviceEntry[]): ProfilePad => {
  const entry = profile.deviceType === 'keyboard' ? null : profileDevice(profile, devices);
  if (!entry) return { controls: [] };
  const order = entry.deviceKey === TOUCH_PAD_KEY ? TOUCH_PREFILL_ORDER : undefined;
  return { controls: resolveDeviceFromEntry(entry).controls, order };
};

export { profilePad };
