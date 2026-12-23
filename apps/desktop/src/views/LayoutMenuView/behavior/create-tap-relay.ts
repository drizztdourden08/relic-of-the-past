/* @layer renderer-hud @kind logic */
import type { MenuTap } from '@app/input/menu-presses';
import type { TapRelay } from '../LayoutMenuView.type';

const createTapRelay = (): TapRelay => {
  let current: ((tap: MenuTap) => void) | null = null;
  return {
    onTap: (tap) => current?.(tap),
    listen: (listener) => { current = listener; },
  };
};

export { createTapRelay };
