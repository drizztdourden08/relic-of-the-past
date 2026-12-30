/* @layer renderer-hud @kind logic */
import type { HudMenuPress } from '@rotp/hud';
import type { StickTilt } from '@app/input/menu-presses';
import type { WayPresses } from '../LayoutMenuView.type';

const heldWay = (held: readonly HudMenuPress[], { up, down, left, right }: WayPresses): StickTilt => {
  const push = (press: HudMenuPress): number => (held.includes(press) ? 1 : 0);
  const [x, y] = [push(right) - push(left), push(down) - push(up)];
  const long = Math.hypot(x, y) || 1;
  return { x: x / long, y: y / long };
};

export { heldWay };
