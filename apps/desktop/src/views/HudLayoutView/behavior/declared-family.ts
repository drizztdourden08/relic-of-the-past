/* @layer renderer-hud @kind logic */
import { peekInputManager } from '@app/input/input-manager/peek-input-manager';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import type { DeviceFamily } from '@rotp/game-data';

const declaredDeviceFamily = (): DeviceFamily | null => {
  const { fed } = useFedCoreStore.getState();
  return fed ? fed.family : (peekInputManager()?.getProfile()?.deviceFamily ?? null);
};

export { declaredDeviceFamily };
