/* @layer renderer-hud @kind logic */
import type { Paint } from '@rotp/hud';

const flatColor = (paint: Paint): string => {
  if (typeof paint === 'string') return paint;
  return 'gradient' in paint ? paint.stops[0]?.color ?? 'transparent' : 'transparent';
};

export { flatColor };
