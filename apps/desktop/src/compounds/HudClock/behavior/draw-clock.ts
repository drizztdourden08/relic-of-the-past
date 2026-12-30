/* @layer renderer-hud @kind logic */
import type { HudClockProps } from '../HudClock.type';
import { clockMoment } from './clock-moment';
import { LOOKS } from './draw-clock.constants';

const drawClock = (ctx: CanvasRenderingContext2D, hour: number, { look, paints, cell }: Pick<HudClockProps, 'cell' | 'look' | 'paints'>): void => {
  const { width: w, height: h } = ctx.canvas;
  ctx.save();
  LOOKS[look]({ ctx, paints, moment: clockMoment(hour), size: { w, h } }, cell);
  ctx.restore();
};

export { drawClock };
