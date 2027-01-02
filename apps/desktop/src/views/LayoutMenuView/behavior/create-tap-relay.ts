/* @layer renderer-hud @kind logic */
import type { HudMenuPress } from '@rotp/hud';
import type { MenuTap } from '@app/input/menu-presses';
import { STICK_AT_REST } from '../LayoutMenuView.constants';
import type { TapRelay } from '../LayoutMenuView.type';

const createTapRelay = (): TapRelay => {
  let current: ((tap: MenuTap) => void) | null = null;
  let held: readonly HudMenuPress[] = [];
  let read: ((tap: MenuTap) => string | null) | null = null, show: ((slot: number) => void) | undefined;
  let tilt = STICK_AT_REST;
  return {
    assignmentOf: (tap) => read?.(tap) ?? null,
    onAssigning: (slot) => show?.(slot),
    setAssignment: (next, paint) => { read = next; show = paint; },
    onShort: (tap) => current?.({ ...tap, slot: null }),
    onTap: (tap) => current?.(tap),
    onHeld: (presses) => { held = presses; },
    onTilt: (now) => { tilt = now; },
    heldNow: () => held,
    tiltNow: () => tilt,
    listen: (listener) => { current = listener; },
  };
};

export { createTapRelay };
