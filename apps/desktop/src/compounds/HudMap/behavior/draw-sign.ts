/* @layer renderer-hud @kind logic */
import { CHEST_GLOW, EMPTY_STRENGTH } from '../HudMap.constants';
import { drawMark } from './draw-mark';
import { MARK_PATHS } from './mark-paths.constants';
import type { MapLook, MapMark } from '../HudMap.type';

const CLOSED: ReadonlySet<MapMark['kind']> = new Set(['chest', 'big-chest']);

const EMPTY: ReadonlySet<MapMark['kind']> = new Set(['chest-open', 'big-chest-open']);

const drawSign = (ctx: CanvasRenderingContext2D, kind: MapMark['kind'], look: MapLook, scale: number): void => {
  const isEmpty = EMPTY.has(kind);
  const ink = { mark: isEmpty ? look.slat : look.mark, edge: look.markEdge };
  ctx.save();
  if (CLOSED.has(kind) && look.glow !== null) {
    ctx.shadowColor = look.glow;
    ctx.shadowBlur = CHEST_GLOW * scale;
    drawMark(ctx, MARK_PATHS[kind].slice(0, 1), ink);
    ctx.shadowColor = 'transparent';
  }
  if (isEmpty) ctx.globalAlpha = EMPTY_STRENGTH;
  drawMark(ctx, MARK_PATHS[kind], ink);
  ctx.restore();
};

export { drawSign };
