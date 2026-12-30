/* @layer renderer-lib @kind logic */
import { hasSecondStick } from '@rotp/hud';
import type { HudControllerKind } from '@rotp/hud';
import { SECOND_STICK } from './menu-presses.constants';

const secondStick = (kind: HudControllerKind): number => {
  if (kind === 'keyboard') return SECOND_STICK.keys;
  return hasSecondStick(kind) ? SECOND_STICK.stick : SECOND_STICK.none;
};

export { secondStick };
