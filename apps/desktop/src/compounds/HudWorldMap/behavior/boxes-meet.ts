/* @layer renderer-hud @kind logic */
import type { ScreenBox } from './world-painter.type';

const boxesMeet = (one: ScreenBox, other: ScreenBox): boolean =>
  one.left < other.right && other.left < one.right && one.top < other.bottom && other.top < one.bottom;

export { boxesMeet };
