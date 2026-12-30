/* @layer renderer-hud @kind logic */
import type { ExtraVerbUse } from '@rotp/input-mapping';
import { activeControllerKind, declaredPadButtons } from '@app/hud/controller-kind';
import { lacksStickPress } from '@app/input/menu-presses';
import { declaredDeviceFamily } from '../../HudLayoutView/behavior/declared-family';
import { deviceFamilyOf } from '../../HudLayoutView/behavior/device-family';

const holdsForSecond = (use: ExtraVerbUse): boolean => {
  const { slots } = use.bindings;
  return lacksStickPress(use, activeControllerKind(slots, deviceFamilyOf(slots, declaredDeviceFamily())), declaredPadButtons());
};

export { holdsForSecond };
