/* @layer renderer-hud @kind logic */
import type { HudClockLook } from '@rotp/hud';
import type { DrawClock, HudClockProps } from '../HudClock.type';
import { clockMoment } from './clock-moment';
import { drawDial } from './draw-dial';
import { drawDisc } from './draw-disc';
import { drawSky } from './draw-sky';

const LOOKS: Readonly<Record<HudClockLook, DrawClock>> = { sky: drawSky, disc: drawDisc, dial: drawDial };

const drawClock = (ctx: CanvasRenderingContext2D, hour: number, { look, paints, cell }: Pick<HudClockProps, 'cell' | 'look' | 'paints'>): void => {
  const { width: w, height: h } = ctx.canvas;
  ctx.save();
  LOOKS[look]({ ctx, paints, moment: clockMoment(hour), size: { w, h } }, cell);
  ctx.restore();
};

export { drawClock };
