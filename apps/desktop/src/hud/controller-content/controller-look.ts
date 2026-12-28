/* @layer renderer-lib @kind logic */
import type { DeviceFamily, ModernSlot } from '@rotp/game-data';
import type { PadLook } from '@app/input/pad-art';
import { GAMECUBE_ICON, LOOK_OF_FAMILY } from './controller-content.constants';

const controllerLook = (slots: readonly ModernSlot[], family: DeviceFamily): PadLook | 'keyboard' => {
  if (family === 'keyboard') return 'keyboard';
  if (slots.some(({ icon }) => icon?.key?.startsWith(GAMECUBE_ICON))) return 'gamecube';
  return LOOK_OF_FAMILY[family] ?? 'generic';
};

export { controllerLook };
