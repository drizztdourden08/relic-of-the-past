/* @layer renderer-lib @kind logic */
import type { DeviceFamily, ModernSlot } from '@rotp/game-data';
import type { HudControllerKind } from '@rotp/hud';
import { GAMECUBE_ICON } from '../controller-content/controller-content.constants';
import { KIND_OF_FAMILY } from './controller-kind.constants';
import { declaredControllerKind } from './declared-controller-kind';

const kindOfLook = (slots: readonly ModernSlot[], family: DeviceFamily): HudControllerKind => {
  if (slots.some(({ icon }) => icon?.key.startsWith(GAMECUBE_ICON))) return 'gamecube';
  return KIND_OF_FAMILY[family] ?? 'generic';
};

const activeControllerKind = (slots: readonly ModernSlot[], family: DeviceFamily): HudControllerKind =>
  (family === 'keyboard' ? 'keyboard' : declaredControllerKind() ?? kindOfLook(slots, family));

export { activeControllerKind };
