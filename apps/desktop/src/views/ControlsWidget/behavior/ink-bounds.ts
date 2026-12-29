/* @layer renderer-widgets @kind logic */
import { INK_PARTS, INK_ROOM } from '../ControlsWidget.constants';
import type { InkBounds } from '../ControlsWidget.type';

const inkBounds = (drawn: HTMLElement): InkBounds | null => {
  const own = drawn.getBoundingClientRect();
  const scale = own.width / drawn.offsetWidth;
  const rects = [...drawn.querySelectorAll(INK_PARTS)].map((part) => part.getBoundingClientRect());
  if (rects.length === 0 || !(scale > 0)) return null;
  const left = Math.min(...rects.map((rect) => rect.left));
  const top = Math.min(...rects.map((rect) => rect.top));
  const right = Math.max(...rects.map((rect) => rect.right));
  const bottom = Math.max(...rects.map((rect) => rect.bottom));
  return {
    x: Math.round((left - own.left) / scale) - INK_ROOM.side,
    y: Math.round((top - own.top) / scale) - INK_ROOM.side,
    width: Math.round((right - left) / scale) + 2 * INK_ROOM.side,
    height: Math.round((bottom - top) / scale) + INK_ROOM.side + INK_ROOM.detail,
  };
};

export { inkBounds };
