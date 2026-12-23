/* @layer renderer-hud @kind logic */
import { resolvePress } from '@rotp/hud';
import type { MenuTap } from '@app/input/menu-presses';
import type { MenuEventOf } from '../LayoutMenuView.type';

const eventOfTap = ({ presses, slot }: MenuTap): MenuEventOf => (state, view) => {
  const on = presses.find((press) => press === 'pause')
    ?? presses.find((press) => resolvePress(press, state, view) !== null)
    ?? presses[0]
    ?? 'slot-any';
  return { kind: 'press', on, slot: slot ?? 0 };
};

export { eventOfTap };
