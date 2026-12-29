/* @layer renderer-hud @kind logic */
import type { HudWorldView, WorldSpotPress } from '../HudWorldMap.type';
import { drawCursor } from './draw-cursor';
import { drawPlaceName } from './draw-place-name';
import type { MarkBoard } from './world-painter.type';

const drawCursorPlace = (
  ctx: CanvasRenderingContext2D, { cursor, nameAt }: HudWorldView, hover: WorldSpotPress | null, { width, height, sight, size }: MarkBoard,
): void => {
  const step = sight.tall / height;
  const ratio = width / Math.max(1, ctx.canvas.clientWidth);
  const spot = cursor ?? (hover && { x: sight.x + (hover.x * ratio - width / 2) * step, y: sight.y + (hover.y * ratio - height / 2) * step });
  if (!spot) return;
  const point = { left: width / 2 + (spot.x - sight.x) / step, top: height / 2 + (spot.y - sight.y) / step, size };
  if (cursor) drawCursor(ctx, point);
  const name = nameAt?.(spot);
  if (name) drawPlaceName(ctx, name, point);
};

export { drawCursorPlace };
