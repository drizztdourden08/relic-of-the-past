/* @layer renderer-lib @kind logic */
import type { HudControllerKind } from '@rotp/hud';
import type { ExtraVerbUse } from '@rotp/input-mapping';
import { NO_STICK_PRESS } from './menu-presses.constants';
import { pressBindings } from './press-bindings';
import type { PadButtons } from './lacks-stick-press.type';

const lacksStickPress = (use: ExtraVerbUse, kind: HudControllerKind, buttons: PadButtons = []): boolean => {
  const binding = pressBindings(use).find(([press]) => press === 'stick-right')?.[1];
  if (!binding || binding.type === 'none') return true;
  if (binding.type !== 'gamepad-button') return false;
  return NO_STICK_PRESS.has(kind) || buttons[binding.index] === false;
};

export { lacksStickPress };
