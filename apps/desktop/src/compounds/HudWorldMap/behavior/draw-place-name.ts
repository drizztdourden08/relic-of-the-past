/* @layer renderer-hud @kind logic */
import { DOT, PIN_EDGE } from '../HudWorldMap.constants';
import { nameFont } from './name-font';
import type { CursorLabel } from './world-painter.type';

const drawPlaceName = (ctx: CanvasRenderingContext2D, { name, tall, at, line }: CursorLabel): void => {
  ctx.font = nameFont(ctx, tall);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineJoin = 'round';
  ctx.lineWidth = tall * 0.32;
  ctx.strokeStyle = PIN_EDGE;
  ctx.strokeText(name, at, line);
  ctx.fillStyle = DOT;
  ctx.fillText(name, at, line);
};

export { drawPlaceName };
