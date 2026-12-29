/* @layer renderer-hud @kind logic */
import { DOT, NAME_LIFT, NAME_SIZE, PIN_EDGE } from '../HudWorldMap.constants';
import type { PointBrush } from './world-painter.type';

const drawPlaceName = (ctx: CanvasRenderingContext2D, name: string, { left, top, size }: PointBrush): void => {
  const tall = size * NAME_SIZE;
  ctx.font = `600 ${tall}px ${getComputedStyle(ctx.canvas).fontFamily}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const half = ctx.measureText(name).width / 2 + tall / 2;
  const at = Math.min(ctx.canvas.width - half, Math.max(half, left));
  const high = top - size * NAME_LIFT;
  const line = high < tall ? top + size * NAME_LIFT : high;
  ctx.lineJoin = 'round';
  ctx.lineWidth = tall * 0.32;
  ctx.strokeStyle = PIN_EDGE;
  ctx.strokeText(name, at, line);
  ctx.fillStyle = DOT;
  ctx.fillText(name, at, line);
};

export { drawPlaceName };
