/* @layer renderer-hud @kind logic */
import { CHEST_GLOW } from '../HudMap.constants';
import { drawMark } from './draw-mark';
import { MARK_PATHS } from './mark-paths.constants';
import type { MapLook, MapMark } from '../HudMap.type';

const CLOSED: ReadonlySet<MapMark['kind']> = new Set(['chest', 'big-chest']);

const drawSign = (ctx: CanvasRenderingContext2D, kind: MapMark['kind'], look: MapLook, scale: number): void => {
  const ink = { mark: look.mark, edge: look.markEdge };
  if (CLOSED.has(kind) && look.glow !== null) {
    ctx.save();
    ctx.shadowColor = look.glow;
    ctx.shadowBlur = CHEST_GLOW * scale;
    drawMark(ctx, MARK_PATHS[kind].slice(0, 1), ink);
    ctx.restore();
  }
  ctx.globalAlpha = kind.endsWith('-open') ? 0.6 : 1;
  drawMark(ctx, MARK_PATHS[kind], ink);
  ctx.globalAlpha = 1;
};

export { drawSign };
