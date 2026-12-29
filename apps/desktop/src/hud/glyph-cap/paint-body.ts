/* @layer renderer-lib @kind logic */
import { itemAt } from '@app/checked-access';
import type { CapLook, CapShape, Rgb } from './glyph-cap.type';
import { DOME_REACH, EDGE_DARKNESS, PRESSED_DARKNESS } from './glyph-cap.constants';
import { rgbOf } from './rgb-of';

const within = (value: number): number => Math.min(1, Math.max(0, value));

const smooth = (value: number): number => {
  const t = within(value);
  return t * t * (3 - 2 * t);
};

const mixed = (from: number, to: number, by: number): number => from + (to - from) * by;

const edgeOf = ({ edge, color }: CapLook): Rgb => {
  if (edge !== undefined) return rgbOf(edge);
  const [r, g, b] = rgbOf(color);
  const kept = 1 - EDGE_DARKNESS;
  return [r * kept, g * kept, b * kept];
};

const paintBody = (ctx: CanvasRenderingContext2D, { size, body, depth, reach }: CapShape, look: CapLook): void => {
  const { light, shade, pressed, edgeWidth } = look;
  const base = rgbOf(look.color);
  const edge = edgeOf(look);
  const line = edgeWidth * size;
  const picture = ctx.createImageData(size, size);
  const top = size / 2 - reach;

  body.forEach((cover, at) => {
    if (cover <= 0) return;
    const deep = itemAt(depth, at);
    const down = within((Math.floor(at / size) - top) / (reach * 2));
    const lit = mixed(1 - down, down, pressed);
    const dome = smooth((deep - line) / (reach * DOME_REACH));
    const darker = shade * (1 - lit) * mixed(1, 0.55, dome) + pressed * PRESSED_DARKNESS;
    const lighter = light * smooth(lit * 1.5 - 0.45) * mixed(0.55, 1, dome);
    const inside = line > 0 ? within(deep - line + 0.5) : 1;
    [0, 1, 2].forEach((channel) => {
      const shaded = mixed(itemAt(base, channel) * (1 - within(darker)), 255, lighter);
      picture.data[at * 4 + channel] = mixed(itemAt(edge, channel), shaded, inside);
    });
    picture.data[at * 4 + 3] = cover * 255;
  });
  ctx.putImageData(picture, 0, 0);
};

export { paintBody };
