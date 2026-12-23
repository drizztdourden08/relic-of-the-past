/* @layer renderer-hud @kind logic */
import { resolveValue } from '@rotp/hud';
import type { Paint } from '@rotp/hud';
import type { StyleScope } from './hud-node-style.type';

const paintToCss = (paint: Paint | undefined, scope: StyleScope): string | undefined => {
  if (paint === undefined) return undefined;
  if (typeof paint === 'string') return paint;
  if ('gradient' in paint) {
    const stops = paint.stops.map((stop) => `${stop.color} ${stop.at * 100}%`).join(', ');
    if (paint.gradient === 'linear') return `linear-gradient(${resolveValue(paint.angle ?? 0, scope)}deg, ${stops})`;
    return `radial-gradient(circle, ${stops})`;
  }
  return `url("${paint.image}")`;
};

export { paintToCss };
