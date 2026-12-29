/* @layer renderer-lib @kind logic */
import type { HudControllerKind } from '@rotp/hud';
import { peekInputManager } from '@app/input/input-manager/peek-input-manager';
import { isTouchProfile } from '@app/input/touch-pad/is-touch-profile';
import { useFedCoreStore } from '@app/stores/fed-core-store';
import { activeEntry } from './active-entry';
import { kindOfEntry } from './kind-of-entry';

const kindInUse = (): HudControllerKind | null => {
  const manager = peekInputManager();
  const profile = manager?.getProfile() ?? null;
  if (isTouchProfile(profile)) return 'touch';
  const entry = activeEntry(manager?.hidDeviceCache ?? [], profile);
  return (entry && kindOfEntry(entry)) ?? null;
};

const declaredControllerKind = (): HudControllerKind | null => {
  const { fed } = useFedCoreStore.getState();
  return fed ? fed.controllerKind : kindInUse();
};

export { declaredControllerKind };
