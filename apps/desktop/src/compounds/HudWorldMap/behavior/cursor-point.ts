/* @layer renderer-hud @kind logic */
import type { HudWorldView, WorldSpotPress } from '../HudWorldMap.type';
import { cursorLabel } from './cursor-label';
import type { CursorPoint, MarkBoard } from './world-painter.type';

const cursorPoint = (
  ctx: CanvasRenderingContext2D, { cursor, nameAt }: HudWorldView, hover: WorldSpotPress | null, { width, height, sight, size }: MarkBoard,
): CursorPoint | null => {
  const step = sight.tall / height;
  const ratio = width / Math.max(1, ctx.canvas.clientWidth);
  const spot = cursor ?? (hover && { x: sight.x + (hover.x * ratio - width / 2) * step, y: sight.y + (hover.y * ratio - height / 2) * step });
  if (!spot) return null;
  const point = { left: width / 2 + (spot.x - sight.x) / step, top: height / 2 + (spot.y - sight.y) / step, size };
  const name = nameAt?.(spot);
  return { point, hasRing: Boolean(cursor), label: name ? cursorLabel(ctx, name, point) : null };
};

export { cursorPoint };
