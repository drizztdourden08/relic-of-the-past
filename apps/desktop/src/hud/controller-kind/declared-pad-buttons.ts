/* @layer renderer-lib @kind logic */
import { peekInputManager } from '@app/input/input-manager/peek-input-manager';
import { activeEntry } from './active-entry';

const declaredPadButtons = (): readonly boolean[] => {
  const manager = peekInputManager();
  return activeEntry(manager?.hidDeviceCache ?? [], manager?.getProfile() ?? null)?.hasButton ?? [];
};

export { declaredPadButtons };
