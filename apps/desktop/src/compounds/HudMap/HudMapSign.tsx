/* @layer renderer-hud @kind component */
import { useCallback } from 'react';
import { HudLiveCanvas } from '../../primitives/HudLiveCanvas';
import { SIGN_ROOM } from './HudMap.constants';
import { drawMark } from './behavior/draw-mark';
import { MARK_PATHS } from './behavior/mark-paths.constants';
import type { HudMapSignProps } from './HudMap.type';

const HudMapSign = ({ sign, mark, edge, side }: HudMapSignProps) => {
  const paint = useCallback((ctx: CanvasRenderingContext2D) => {
    const { width, height } = ctx.canvas;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, width, height);
    ctx.translate(width / 2, height / 2);
    ctx.scale(width / SIGN_ROOM, height / SIGN_ROOM);
    drawMark(ctx, MARK_PATHS[sign], { mark, edge });
  }, [edge, mark, sign]);

  return <HudLiveCanvas width={side} height={side} paint={paint} still />;
};

export { HudMapSign };
