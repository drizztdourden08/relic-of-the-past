/* @layer renderer-hud @kind logic */
import type { HudMenuPress } from '@rotp/hud';
import { zoomMapPage } from '@app/game/map-view';
import type { MenuTap } from '@app/input/menu-presses';
import { TILT_SPEED } from '../LayoutMenuView.constants';
import type { TapRelay } from '../LayoutMenuView.type';

const createTapRelay = (): TapRelay => {
  let current: ((tap: MenuTap) => void) | null = null;
  let held: readonly HudMenuPress[] = [];
  let zoom = zoomMapPage;
  return {
    onTap: (tap) => current?.(tap),
    onHeld: (presses) => { held = presses; },
    onTilt: (tilt) => zoom(1 - tilt * TILT_SPEED),
    heldNow: () => held,
    listen: (listener) => { current = listener; },
    zoomWith: (zoomer) => { zoom = zoomer ?? zoomMapPage; },
  };
};

export { createTapRelay };
