/* @layer renderer-hud @kind hook */
import { useCallback, useEffect, useRef } from 'react';
import { FRAMES_AN_HOUR } from '../HudClock.constants';
import type { HudClockProps } from '../HudClock.type';
import { drawClock } from './draw-clock';

const useClockPainter = (props: HudClockProps): ((ctx: CanvasRenderingContext2D) => void) => {
  const latest = useRef(props);
  const shown = useRef('');
  useEffect(() => {
    latest.current = props;
    shown.current = '';
  });

  return useCallback((ctx) => {
    const { width: w, height: h } = ctx.canvas;
    const { hourNow, width, ...rest } = latest.current;
    const hour = hourNow();
    const step = hour === null ? null : Math.round(hour * FRAMES_AN_HOUR);
    const key = [step, w, h].join('|');
    if (key === shown.current) return;
    shown.current = key;
    ctx.clearRect(0, 0, w, h);
    if (step !== null) drawClock(ctx, step / FRAMES_AN_HOUR, { ...rest, cell: rest.cell * (w / width) });
  }, []);
};

export { useClockPainter };
