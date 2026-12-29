/* @layer renderer-hud @kind logic */
import type { HudMenuPress } from '@rotp/hud';

const heldWay = (held: readonly HudMenuPress[]): { x: number; y: number } => {
  const push = (press: HudMenuPress): number => (held.includes(press) ? 1 : 0);
  const [x, y] = [push('right') - push('left'), push('down') - push('up')];
  const long = Math.hypot(x, y) || 1;
  return { x: x / long, y: y / long };
};

export { heldWay };
