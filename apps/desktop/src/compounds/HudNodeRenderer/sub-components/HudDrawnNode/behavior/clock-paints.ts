/* @layer renderer-hud @kind logic */
import type { HudClockSpec } from '@rotp/hud';
import type { ClockPaints } from '../../../../HudClock';
import { lineColor } from './line-color';

const clockPaints = ({ day, dusk, haze = dusk, night, sun, moon, line }: HudClockSpec): ClockPaints => ({
  day: lineColor(day), dusk: lineColor(dusk), haze: lineColor(haze), night: lineColor(night), sun: lineColor(sun), moon: lineColor(moon), line: lineColor(line),
});

export { clockPaints };
