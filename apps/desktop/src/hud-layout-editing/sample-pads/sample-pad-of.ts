/* @layer renderer-components @kind logic */
import type { DeviceFamily, ModernSlot } from '@rotp/game-data';
import type { HudControllerKind } from '@rotp/hud';
import { activeControllerKind } from '@app/hud/controller-kind';
import { deviceFamilyOf } from '@app/views/HudLayoutView/behavior/device-family';
import { padSlots } from './pad-slots';
import { FAMILY_OF_KIND, OWN_CONTROLLER } from './sample-pads.constants';
import type { PreviewController } from './sample-pads.type';

const samplePadOf = (
  controller: PreviewController, own: readonly ModernSlot[],
): { slots: readonly ModernSlot[]; family: DeviceFamily; kind: HudControllerKind } => {
  if (controller !== OWN_CONTROLLER) {
    return { slots: padSlots(controller), family: FAMILY_OF_KIND[controller], kind: controller };
  }
  const family = deviceFamilyOf(own);
  return { slots: own, family, kind: activeControllerKind(own, family) };
};

export { samplePadOf };
