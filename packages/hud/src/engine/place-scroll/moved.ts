/* @layer shared-hud @kind logic */
import type { Rect } from '../../layouts/geometry.type';
import type { Axis } from './scrolled.type';

const moved = (box: Rect, axis: Axis, by: number): Rect => (
  axis === 'x' ? { ...box, x: box.x + by } : { ...box, y: box.y + by }
);

export { moved };
