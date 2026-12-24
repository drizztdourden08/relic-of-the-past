/* @layer renderer-components @kind logic */
import type { DeviceEntry } from '@drizztdourden08/brock-input';
import { getInputManager } from '@app/input/input-manager/get-input-manager';
import { withTouchDevice } from '@app/input/touch-pad/with-touch-device';

const knownDevices = (): readonly DeviceEntry[] => withTouchDevice(getInputManager().hidDeviceCache);

export { knownDevices };
