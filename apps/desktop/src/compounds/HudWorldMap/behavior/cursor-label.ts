/* @layer renderer-hud @kind logic */
import { NAME_LIFT, NAME_SIZE } from '../HudWorldMap.constants';
import { nameFont } from './name-font';
import type { CursorLabel, PointBrush } from './world-painter.type';

const cursorLabel = (ctx: CanvasRenderingContext2D, name: string, { left, top, size }: PointBrush): CursorLabel => {
  const tall = size * NAME_SIZE;
  ctx.font = nameFont(ctx, tall);
  const half = ctx.measureText(name).width / 2 + tall / 2;
  const at = Math.min(ctx.canvas.width - half, Math.max(half, left));
  const high = top - size * NAME_LIFT;
  const line = high < tall ? top + size * NAME_LIFT : high;
  return { name, tall, at, line, box: { left: at - half, top: line - tall, right: at + half, bottom: line + tall } };
};

export { cursorLabel };
