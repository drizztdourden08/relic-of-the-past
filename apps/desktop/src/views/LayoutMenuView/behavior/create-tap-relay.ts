/* @layer renderer-hud @kind logic */
import type { HudMenuPress } from '@rotp/hud';
import type { MenuTap } from '@app/input/menu-presses';
import type { TapRelay } from '../LayoutMenuView.type';

const createTapRelay = (): TapRelay => {
  let current: ((tap: MenuTap) => void) | null = null;
  let held: readonly HudMenuPress[] = [];
  return {
    onTap: (tap) => current?.(tap),
    onHeld: (presses) => { held = presses; },
    heldNow: () => held,
    listen: (listener) => { current = listener; },
  };
};

export { createTapRelay };
