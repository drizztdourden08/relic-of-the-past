/* @layer renderer-lib @kind logic */
import type { DeviceFamily, ModernSlot } from '@rotp/game-data';
import type { HudControllerKind } from '@rotp/hud';
import { peekInputManager } from '@app/input/input-manager/peek-input-manager';
import { isTouchProfile } from '@app/input/touch-pad/is-touch-profile';
import { GAMECUBE_ICON } from '../controller-content/controller-content.constants';
import { activeEntry } from './active-entry';
import { KIND_OF_FAMILY } from './controller-kind.constants';
import { kindOfEntry } from './kind-of-entry';

const kindInUse = (): HudControllerKind | undefined => {
  const manager = peekInputManager();
  const profile = manager?.getProfile() ?? null;
  if (isTouchProfile(profile)) return 'touch';
  const entry = activeEntry(manager?.hidDeviceCache ?? [], profile);
  return entry && kindOfEntry(entry);
};

const kindOfLook = (slots: readonly ModernSlot[], family: DeviceFamily): HudControllerKind => {
  if (slots.some(({ icon }) => icon?.key.startsWith(GAMECUBE_ICON))) return 'gamecube';
  return KIND_OF_FAMILY[family] ?? 'generic';
};

const activeControllerKind = (slots: readonly ModernSlot[], family: DeviceFamily): HudControllerKind =>
  (family === 'keyboard' ? 'keyboard' : kindInUse() ?? kindOfLook(slots, family));

export { activeControllerKind };
