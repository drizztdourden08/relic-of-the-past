/* @layer renderer-hud @kind logic */
import { AT_REST } from './drawing.constants';
import type { DrawTransform, HudPoint, HudRect, PlacedLook } from './node-drawing.type';

const placeLook = (
  { x, y, w, h }: HudRect, grow: number, above: DrawTransform = AT_REST, offset: HudPoint = AT_REST,
): PlacedLook => {
  const middle = { x: x + w / 2, y: y + h / 2 };
  const zoom = above.zoom * grow;
  const shift = {
    x: above.x + above.zoom * middle.x * (1 - grow),
    y: above.y + above.zoom * middle.y * (1 - grow),
  };
  return {
    zoom,
    rect: { x: zoom * middle.x + shift.x - w / 2, y: zoom * middle.y + shift.y - h / 2, w, h },
    inner: { zoom, x: shift.x + zoom * offset.x, y: shift.y + zoom * offset.y },
  };
};

export { placeLook };
