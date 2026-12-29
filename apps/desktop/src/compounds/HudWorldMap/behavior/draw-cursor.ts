/* @layer renderer-hud @kind logic */
import { DOT, PIN_EDGE } from '../HudWorldMap.constants';
import type { PointBrush } from './world-painter.type';

const drawCursor = (ctx: CanvasRenderingContext2D, { left, top, size }: PointBrush): void => {
  [{ wide: 0.42, colour: PIN_EDGE }, { wide: 0.2, colour: DOT }].forEach(({ wide, colour }) => {
    ctx.beginPath();
    ctx.arc(left, top, size * 0.75, 0, Math.PI * 2);
    ctx.lineWidth = size * wide;
    ctx.strokeStyle = colour;
    ctx.stroke();
  });
};

export { drawCursor };
